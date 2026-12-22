import CrmClient from '../src/Client.js';

const BASE = 'http://localhost:8002';

function mockFetch(json = {}) {
    return jest.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve(json) });
}

beforeEach(() => {
    delete process.env.CRM_API_BASE_URL;
});

afterEach(() => {
    delete global.fetch;
    delete process.env.CRM_API_BASE_URL;
});

// ─── baseUrl resolution ───────────────────────────────────────────────────────

describe('baseUrl resolution', () => {
    test('uses explicit baseUrl when provided', async () => {
        global.fetch = mockFetch();
        const client = new CrmClient('https://custom.example.com');
        await client.get('/test');
        expect(global.fetch).toHaveBeenCalledWith(
            'https://custom.example.com/test',
            expect.any(Object)
        );
    });

    test('strips trailing slash from explicit baseUrl', async () => {
        global.fetch = mockFetch();
        const client = new CrmClient('https://custom.example.com/');
        await client.get('/test');
        expect(global.fetch).toHaveBeenCalledWith(
            'https://custom.example.com/test',
            expect.any(Object)
        );
    });

    test('uses CRM_API_BASE_URL env var when baseUrl is null', async () => {
        process.env.CRM_API_BASE_URL = 'https://env.example.com';
        global.fetch = mockFetch();
        const client = new CrmClient(null);
        await client.get('/test');
        expect(global.fetch).toHaveBeenCalledWith(
            'https://env.example.com/test',
            expect.any(Object)
        );
    });

    test('baseUrl getter exposes the resolved base URL', () => {
        const client = new CrmClient('https://custom.example.com/');
        expect(client.baseUrl).toBe('https://custom.example.com');
    });

    test('explicit baseUrl takes precedence over env var', async () => {
        process.env.CRM_API_BASE_URL = 'https://env.example.com';
        global.fetch = mockFetch();
        const client = new CrmClient('https://explicit.example.com');
        await client.get('/test');
        expect(global.fetch).toHaveBeenCalledWith(
            'https://explicit.example.com/test',
            expect.any(Object)
        );
    });
});

// ─── HTTP methods ─────────────────────────────────────────────────────────────

describe('HTTP methods', () => {
    let client;

    beforeEach(() => {
        global.fetch = mockFetch();
        client = new CrmClient(BASE);
    });

    test('get() sends GET with no body', async () => {
        await client.get('/path');
        const [url, options] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/path`);
        expect(options.method).toBe('GET');
        expect(options.body).toBeUndefined();
    });

    test('get() appends query params, dropping null/undefined', async () => {
        await client.get('/path', { a: 1, b: null, c: undefined });
        const [url] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/path?a=1`);
    });

    test('post() sends POST with body', async () => {
        await client.post('/path', { key: 'val' });
        const [url, options] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/path`);
        expect(options.method).toBe('POST');
        expect(options.body).toBe(JSON.stringify({ key: 'val' }));
    });

    test('post() sends POST with no body when not provided', async () => {
        await client.post('/path');
        const [, options] = global.fetch.mock.calls[0];
        expect(options.method).toBe('POST');
        expect(options.body).toBeUndefined();
    });

    test('put() sends PUT with body', async () => {
        await client.put('/path', { key: 'val' });
        const [, options] = global.fetch.mock.calls[0];
        expect(options.method).toBe('PUT');
        expect(options.body).toBe(JSON.stringify({ key: 'val' }));
    });

    test('patch() sends PATCH with body', async () => {
        await client.patch('/path', { key: 'val' });
        const [, options] = global.fetch.mock.calls[0];
        expect(options.method).toBe('PATCH');
        expect(options.body).toBe(JSON.stringify({ key: 'val' }));
    });

    test('del() sends DELETE with no body', async () => {
        await client.del('/path');
        const [url, options] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/path`);
        expect(options.method).toBe('DELETE');
        expect(options.body).toBeUndefined();
    });

    test('Accept is always sent, Content-Type only with a body', async () => {
        await client.get('/path');
        await client.post('/path');
        await client.del('/path');
        await client.post('/path', { key: 'val' });

        const sent = global.fetch.mock.calls.map(([, options]) => options.headers);
        expect(sent.map((headers) => headers.Accept)).toEqual(Array(4).fill('application/json'));
        expect(sent.map((headers) => headers['Content-Type'])).toEqual([undefined, undefined, undefined, 'application/json']);
    });

    test('credentials is always include', async () => {
        await client.get('/path');
        const [, options] = global.fetch.mock.calls[0];
        expect(options.credentials).toBe('include');
    });

    test('stores response cookies and sends them on later requests in Node', async () => {
        global.fetch = jest.fn()
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                headers: {
                    getSetCookie: () => ['token=abc123; Path=/; HttpOnly; SameSite=Lax'],
                },
                json: () => Promise.resolve({ success: 'ok' }),
            })
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: () => Promise.resolve({ id: 1 }),
            });
        client = new CrmClient(BASE);

        await client.post('/auth/login', { email: 'admin@example.com', password: 'secret' });
        await client.get('/organizations/mine');

        const [, options] = global.fetch.mock.calls[1];
        expect(options.headers.Cookie).toBe('token=abc123');
    });

    test('returns parsed JSON from response', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ id: 1, name: 'test' }),
        });
        client = new CrmClient(BASE);
        const result = await client.get('/path');
        expect(result).toEqual({ id: 1, name: 'test' });
    });

    test('unwraps the crm-api response envelope when success is true', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            text: () => Promise.resolve(JSON.stringify({ success: true, response: { success: 'ok' } })),
        });
        client = new CrmClient(BASE);
        const result = await client.post('/auth/login', { email: 'a@b.com', password: 'secret' });
        expect(result).toEqual({ success: 'ok' });
    });

    test('returns null for empty response text', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            text: () => Promise.resolve(''),
        });
        client = new CrmClient(BASE);
        const result = await client.get('/path');
        expect(result).toBeNull();
    });

    test('returns null for no-content responses', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 204,
            json: jest.fn(),
        });
        client = new CrmClient(BASE);
        const result = await client.del('/path');
        expect(result).toBeNull();
    });

    test('upload() sends a POST with the raw FormData body and credentials included, no Content-Type', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            text: () => Promise.resolve(JSON.stringify({ success: true, response: { id: 1 } })),
        });
        client = new CrmClient(BASE);
        const formData = { append: jest.fn() };
        const result = await client.upload('/files/upload', formData);

        const [url, options] = global.fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/files/upload`);
        expect(options.method).toBe('POST');
        expect(options.body).toBe(formData);
        expect(options.credentials).toBe('include');
        expect(options.headers['Content-Type']).toBeUndefined();
        expect(result).toEqual({ id: 1 });
    });

    test('upload() throws with status and data on a non-2xx response', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 422,
            text: () => Promise.resolve(JSON.stringify({ success: false, errors: 'Invalid file' })),
        });
        client = new CrmClient(BASE);
        await expect(client.upload('/files/upload', {})).rejects.toMatchObject({
            status: 422,
            data: { success: false, errors: 'Invalid file' },
        });
    });

    test('throws with status and data on a non-2xx response', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 401,
            text: () => Promise.resolve(JSON.stringify({ success: false, errors: 'Unauthorized' })),
        });
        client = new CrmClient(BASE);
        await expect(client.get('/auth/user')).rejects.toMatchObject({
            status: 401,
            data: { success: false, errors: 'Unauthorized' },
        });
    });
});

// ─── getCookie / setCookie ─────────────────────────────────────────────────────

describe('getCookie / setCookie', () => {
    test('getCookie returns null when the cookie was never set', () => {
        const client = new CrmClient(BASE);
        expect(client.getCookie('token')).toBeNull();
    });

    test('setCookie seeds a cookie that is sent on the next request', async () => {
        global.fetch = mockFetch();
        const client = new CrmClient(BASE);
        client.setCookie('token', 'abc123');

        await client.get('/path');

        const [, options] = global.fetch.mock.calls[0];
        expect(options.headers.Cookie).toBe('token=abc123');
    });

    test('getCookie reads back a cookie captured from a response', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            headers: { getSetCookie: () => ['token=abc123; Path=/; HttpOnly'] },
            json: () => Promise.resolve({ success: 'ok' }),
        });
        const client = new CrmClient(BASE);

        await client.post('/auth/login', { email: 'admin@example.com', password: 'secret' });

        expect(client.getCookie('token')).toBe('abc123');
    });
});

// ─── configure ────────────────────────────────────────────────────────────────

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });

describe('configure', () => {
    test('returns the client, and no argument changes nothing', async () => {
        global.fetch = mockFetch();
        const client = new CrmClient(BASE);

        expect(client.configure()).toBe(client);
        await client.get('/path');

        const [, options] = global.fetch.mock.calls[0];
        expect(options).toEqual({ method: 'GET', headers: { Accept: 'application/json' }, credentials: 'include' });
    });

    test('credentials applies to requests, uploads and downloads', async () => {
        const fetch = jest.fn(async () => json({}));
        const client = new CrmClient(BASE).configure({ credentials: 'same-origin', fetch });

        await client.get('/path');
        await client.upload('/path', new FormData());
        await client.download('/path');

        expect(fetch.mock.calls.map(([, options]) => options.credentials)).toEqual(Array(3).fill('same-origin'));
    });

    test('credentials omit neither sends nor stores cookies in Node', async () => {
        const fetch = jest.fn(async () => new Response('{}', { headers: { 'Set-Cookie': 'other=1; Path=/' } }));
        const client = new CrmClient(BASE).configure({ credentials: 'omit', fetch });
        client.setCookie('token', 'abc123');

        await client.get('/path');
        await client.get('/path');

        expect(fetch.mock.calls[1][1].headers.Cookie).toBeUndefined();
        expect(client.getCookie('other')).toBeNull();
    });

    test('headers are sent with requests, uploads and downloads, and win over the defaults', async () => {
        const fetch = jest.fn(async () => json({}));
        const client = new CrmClient(BASE).configure({ fetch, headers: { 'X-Extra': 'one', Accept: 'text/plain' } });

        await client.post('/path', { a: 1 });
        await client.upload('/path', new FormData());
        await client.download('/path');

        for (const [, options] of fetch.mock.calls) {
            expect(options.headers).toMatchObject({ 'X-Extra': 'one', Accept: 'text/plain' });
        }
    });

    test('headers are replaced by a later call, and other options are kept', async () => {
        const fetch = jest.fn(async () => json({}));
        const client = new CrmClient(BASE).configure({ fetch, headers: { 'X-First': '1' }, credentials: 'omit' });

        client.configure({ headers: { 'X-Second': '2' } });
        await client.get('/path');

        const [, options] = fetch.mock.calls[0];
        expect(options.headers).toEqual({ Accept: 'application/json', 'X-Second': '2' });
        expect(options.credentials).toBe('omit');
    });

    test('fetch replaces the global one and is called unbound', async () => {
        global.fetch = jest.fn();
        let receiver = null;
        const client = new CrmClient(BASE).configure({
            fetch: async function () { receiver = this; return json({ id: 1 }); },
        });

        await expect(client.get('/path')).resolves.toEqual({ id: 1 });
        expect(receiver).toBeUndefined();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    test('fetch null goes back to the global one', async () => {
        const fetch = jest.fn();
        global.fetch = mockFetch();
        const client = new CrmClient(BASE).configure({ fetch });

        await client.configure({ fetch: null }).get('/path');

        expect(fetch).not.toHaveBeenCalled();
        expect(global.fetch).toHaveBeenCalledTimes(1);
    });
});

// ─── errors ───────────────────────────────────────────────────────────────────

describe('errors', () => {
    const fail = (body, status = 422) => new CrmClient(BASE)
        .configure({ fetch: async () => new Response(body, { status }) })
        .get('/path')
        .then(() => { throw new Error('should have failed'); }, (error) => error);

    test.each([
        ['validation', { errors: { error: 'Invalid.', errors: { email: ['Taken.', 'Too long.'], name: ['Required.'] } } },
            'Invalid.', ['Taken.', 'Too long.', 'Required.']],
        ['message inside errors', { errors: { error: 'Refused.' } }, 'Refused.', ['Refused.']],
        ['top level message', { error: 'Refused.' }, 'Refused.', []],
        ['field map only', { errors: { email: ['Taken.'], code: 3 } }, null, ['Taken.']],
        ['errors as text', { errors: 'Unauthorized' }, null, []],
        ['no details', { success: false }, null, []],
    ])('%s', async (_name, body, serverMessage, reasons) => {
        const error = await fail(JSON.stringify(body));

        expect(error).toMatchObject({ message: 'HTTP 422', status: 422, data: body });
        expect(error.serverMessage).toBe(serverMessage);
        expect(error.reasons).toEqual(reasons);
    });

    test('empty body', async () => {
        const error = await fail('', 500);
        expect(error).toMatchObject({ status: 500, data: null, serverMessage: null, reasons: [] });
    });

    test('body that is not JSON', async () => {
        const error = await fail('<html>Bad gateway</html>', 502);
        expect(error).toMatchObject({ status: 502, serverMessage: null, reasons: [] });
        expect(error.data).toBeUndefined();
    });
});

// ─── onError ──────────────────────────────────────────────────────────────────

describe('onError', () => {
    const setup = (response) => {
        const onError = jest.fn();
        const client = new CrmClient(BASE).configure({ onError, fetch: async () => response() });
        return { client, onError };
    };
    const unauthorized = () => json({ error: 'No session.' }, 401);

    test.each([
        ['get', (client) => client.get('/auth/user', { a: 1 }), '/auth/user'],
        ['post', (client) => client.post('/things?x=1'), '/things'],
        ['upload', (client) => client.upload('/files', new FormData()), '/files'],
        ['download', (client) => client.download('/files/1'), '/files/1'],
    ])('%s gets the error and the path without its query', async (_name, call, path) => {
        const { client, onError } = setup(unauthorized);

        const error = await call(client).catch((caught) => caught);

        expect(error).toMatchObject({ status: 401, serverMessage: 'No session.' });
        expect(onError.mock.calls).toEqual([[error, path]]);
    });

    test('is called when the request never gets an answer', async () => {
        const failure = new TypeError('fetch failed');
        const { client, onError } = setup(() => { throw failure; });

        await expect(client.get('/path')).rejects.toBe(failure);
        expect(onError).toHaveBeenCalledWith(failure, '/path');
    });

    test('is not called on success', async () => {
        const { client, onError } = setup(() => json({}));
        await client.get('/path');
        expect(onError).not.toHaveBeenCalled();
    });

    test('a handler that throws does not replace the request error', async () => {
        const { client, onError } = setup(unauthorized);
        onError.mockImplementation(() => { throw new Error('handler'); });

        await expect(client.get('/path')).rejects.toMatchObject({ status: 401 });
    });

    test('null removes the handler', async () => {
        const { client, onError } = setup(unauthorized);

        await expect(client.configure({ onError: null }).get('/path')).rejects.toMatchObject({ status: 401 });
        expect(onError).not.toHaveBeenCalled();
    });
});

// ─── empty answers, downloads, addresses ──────────────────────────────────────

describe('empty answers', () => {
    test.each([
        ['200 with no body', () => new Response('', { status: 200 })],
        ['204', () => new Response(null, { status: 204 })],
        ['205', () => new Response(null, { status: 205 })],
    ])('%s resolves to null', async (_name, response) => {
        const client = new CrmClient(BASE).configure({ fetch: async () => response() });
        await expect(client.get('/path')).resolves.toBeNull();
        await expect(client.upload('/path', new FormData())).resolves.toBeNull();
    });
});

describe('download', () => {
    test('GETs the path and resolves to the file', async () => {
        const fetch = jest.fn(async () => new Response('%PDF-1.7', { headers: { 'Content-Type': 'application/pdf' } }));
        const client = new CrmClient(BASE).configure({ fetch });
        client.setCookie('token', 'abc123');

        const file = await client.download('/files/1');

        expect(file.type).toBe('application/pdf');
        await expect(file.text()).resolves.toBe('%PDF-1.7');
        const [url, options] = fetch.mock.calls[0];
        expect(url).toBe(`${BASE}/files/1`);
        expect(options).toEqual({
            method: 'GET',
            headers: { Accept: 'application/json', Cookie: 'token=abc123' },
            credentials: 'include',
        });
    });

    test('a JSON file is returned as it is', async () => {
        const client = new CrmClient(BASE).configure({ fetch: async () => json({ success: true, response: 1 }) });
        const file = await client.download('/export');
        await expect(file.text()).resolves.toBe('{"success":true,"response":1}');
    });

    test('rejects with the API details', async () => {
        const client = new CrmClient(BASE).configure({ fetch: async () => json({ errors: { error: 'Not found.' } }, 404) });
        await expect(client.download('/files/1')).rejects.toMatchObject({ status: 404, serverMessage: 'Not found.' });
    });
});

describe('url', () => {
    const client = new CrmClient(BASE);

    test.each([
        ['no params', ['/path'], `${BASE}/path`],
        ['params, dropping null and undefined', ['/path', { a: 'x y', b: null, c: undefined, d: 0 }], `${BASE}/path?a=x+y&d=0`],
        ['a path that has a query', ['/path?a=1', { b: 2 }], `${BASE}/path?a=1&b=2`],
        ['params with nothing to send', ['/path', { a: null }], `${BASE}/path`],
    ])('%s', (_name, args, expected) => {
        expect(client.url(...args)).toBe(expected);
    });
});
