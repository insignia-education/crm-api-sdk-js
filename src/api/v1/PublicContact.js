/** A visitor proving their email address before opening something on a public page. No session. */
export default class PublicContact {
    #client;
    constructor(client) { this.#client = client; }

    /** Emails a code. data: { email, name, language, captcha_token }. */
    start(username, data)   { return this.#client.post(`/public/${encodeURIComponent(username)}/contact/start`, data); }
    /** data: { email, code }. Resolves to { token, expires_in }. */
    confirm(username, data) { return this.#client.post(`/public/${encodeURIComponent(username)}/contact/confirm`, data); }
}
