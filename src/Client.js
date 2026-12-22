export default class CrmClient {
    #baseUrl;
    #cookies = new Map();
    #credentials = 'include';
    #extraHeaders = {};
    #fetch = null;
    #onError = null;

    constructor(baseUrl) {
        this.#baseUrl = CrmClient._resolve(baseUrl);
    }

    /**
     * Changes how requests are made. Only the options given are changed. Returns the client.
     *
     * - credentials: fetch credentials mode, 'include' by default. 'omit' also turns off the Node cookie replay.
     * - headers: extra headers for every request. They win over the client's own.
     * - fetch: used instead of the global fetch.
     * - onError: called as onError(error, path) before a failed request rejects. null removes it.
     */
    configure({ credentials, headers, fetch, onError } = {}) {
        if (credentials !== undefined) this.#credentials = credentials;
        if (headers !== undefined) this.#extraHeaders = { ...headers };
        if (fetch !== undefined) this.#fetch = fetch;
        if (onError !== undefined) this.#onError = onError;
        return this;
    }

    /** For building direct links (e.g. a file-download endpoint meant for <a href>/window.open, not a JSON fetch). */
    get baseUrl() {
        return this.#baseUrl;
    }

    /** Node only — reads back a cookie captured from a prior response (e.g. to persist a session's JWT). */
    getCookie(name) {
        return this.#cookies.get(name) ?? null;
    }

    /** Node only — seeds a cookie onto this client (e.g. to rehydrate a session captured earlier) so it's sent on subsequent requests. */
    setCookie(name, value) {
        this.#cookies.set(name, value);
    }

    static _resolve(baseUrl) {
        const envBaseUrl = typeof process !== 'undefined'
            ? process.env?.CRM_API_BASE_URL ?? null
            : null;

        // Placeholder default — crm-api's production domain isn't finalized yet
        // (beta is api.beta.zubi.solutions). Real consumers should always pass
        // an explicit baseUrl or set CRM_API_BASE_URL.
        baseUrl = baseUrl ?? envBaseUrl ?? 'https://api.zubi.solutions';
        baseUrl = baseUrl.replace(/\/$/, '');
        return baseUrl;
    }

    #headers(hasJsonBody = false) {
        const headers = { 'Accept': 'application/json' };

        // Only with a body: on a GET it would make the browser send a preflight request first.
        if (hasJsonBody) headers['Content-Type'] = 'application/json';

        if (this.#baseUrl.includes('ngrok')) headers['ngrok-skip-browser-warning'] = 'true';

        const cookie = this.#cookieHeader();
        if (cookie) headers.Cookie = cookie;

        return { ...headers, ...this.#extraHeaders };
    }

    #cookieHeader() {
        if (typeof window !== 'undefined' || this.#credentials === 'omit' || this.#cookies.size === 0) return null;

        return Array.from(this.#cookies.entries())
            .map(([name, value]) => `${name}=${value}`)
            .join('; ');
    }

    #storeCookies(response) {
        if (typeof window !== 'undefined' || this.#credentials === 'omit') return;

        const headers = response.headers;
        const setCookies = typeof headers?.getSetCookie === 'function'
            ? headers.getSetCookie()
            : [headers?.get?.('set-cookie')].filter(Boolean);

        for (const setCookie of setCookies) {
            const [pair] = setCookie.split(';');
            const separator = pair.indexOf('=');
            if (separator === -1) continue;

            this.#cookies.set(pair.slice(0, separator), pair.slice(separator + 1));
        }
    }

    async #parseResponse(response) {
        if ([204, 205].includes(response.status)) return null;

        try {
            if (typeof response.text === 'function') {
                const text = await response.text();
                return text === '' ? null : JSON.parse(text);
            }

            return await response.json();
        } catch (error) {
            if (error instanceof SyntaxError && error.message.includes('Unexpected end')) {
                return null;
            }
            throw error;
        }
    }

    async #httpError(response) {
        const error = new Error(`HTTP ${response.status}`);
        error.status = response.status;

        let body = null;
        try {
            body = await this.#parseResponse(response);
            error.data = body;
        } catch { /* body wasn't parseable — leave error.data unset */ }

        // The API's own explanation and, for invalid input, what to fix field by field.
        error.serverMessage = body?.errors?.error ?? body?.error ?? null;
        const reasons = body?.errors?.errors ?? body?.errors ?? null;
        error.reasons = reasons && typeof reasons === 'object'
            ? Object.values(reasons).flat().filter((reason) => typeof reason === 'string')
            : [];

        return error;
    }

    async #send(path, options, read) {
        try {
            // Called unbound: the browser's fetch refuses to run as a method of another object.
            const send = this.#fetch ?? fetch;
            const response = await send(`${this.#baseUrl}${path}`, { ...options, credentials: this.#credentials });
            this.#storeCookies(response);
            if (!response.ok) throw await this.#httpError(response);
            return await read(response);
        } catch (error) {
            try {
                this.#onError?.(error, path.split('?')[0]);
            } catch { /* the caller gets the request's error, not the handler's */ }
            throw error;
        }
    }

    async #unwrap(response) {
        const data = await this.#parseResponse(response);
        return data?.success ? data.response : data;
    }

    async #request(method, path, body = null, headers = null) {
        const options = { method, headers: { ...this.#headers(body !== null), ...headers } };
        if (body !== null) options.body = JSON.stringify(body);
        return this.#send(path, options, (response) => this.#unwrap(response));
    }

    #withQuery(path, params) {
        if (!params || typeof params !== 'object') return path;

        const qs = new URLSearchParams(
            Object.entries(params).filter(([, v]) => v !== undefined && v !== null)
        ).toString();
        return qs ? `${path}${path.includes('?') ? '&' : '?'}${qs}` : path;
    }

    /** The full address of `path` on the API, for links and anything else that is not a call through this client. */
    url(path, params = null) {
        return `${this.#baseUrl}${this.#withQuery(path, params)}`;
    }

    /**
     * Resolves to the file at `path` as a Blob. Fails like any other request. cache: the fetch cache mode;
     * params: the query, as in get().
     */
    async download(path, { cache, params } = {}) {
        const options = { method: 'GET', headers: this.#headers() };
        if (cache !== undefined) options.cache = cache;
        return this.#send(this.#withQuery(path, params), options, (response) => response.blob());
    }

    async upload(path, formData) {
        // POST, not PUT: PHP only parses multipart/form-data bodies into $_FILES for
        // POST requests — a PUT with the exact same body leaves $_FILES empty and the
        // raw body unread, so `$request->file(...)` is always null server-side.
        // No Content-Type: fetch sets it, with the multipart boundary.
        return this.#send(
            path,
            { method: 'POST', headers: this.#headers(), body: formData },
            (response) => this.#unwrap(response),
        );
    }

    /** headers: extra headers for this request only. */
    get(path, params = null, headers = null) { return this.#request('GET', this.#withQuery(path, params), null, headers); }
    post(path, body = null, headers = null)  { return this.#request('POST', path, body, headers); }
    put(path, body = null)  { return this.#request('PUT',    path, body); }
    patch(path, body = null){ return this.#request('PATCH',  path, body); }
    del(path, body = null)  { return this.#request('DELETE', path, body); }
}
