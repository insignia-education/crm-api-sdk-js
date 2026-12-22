/**
 * A web chat as its visitor meets it. No session: the visitor's token, answered by the first message, is who they
 * are. It travels in a header, never in an address.
 */
export default class PublicWebchat {
    #client;
    constructor(client) { this.#client = client; }

    /** { organization, title, color, greeting, allowed_sites, captcha_action }. */
    settings(key) { return this.#client.get(webchatPath(key)); }
    /** { messages: [{ id, from: 'visitor' | 'team', text, file, created_at }] }. params: { after }. */
    messages(key, token, params) { return this.#client.get(`${webchatPath(key)}/messages`, params, identity(token)); }
    /**
     * data: { text, name, captcha_token (without a token), client_id }. Resolves to { token, message }; token only
     * for a new visitor.
     */
    send(key, token, data) { return this.#client.post(`${webchatPath(key)}/messages`, data, identity(token)); }
    /** Emails a code to the visitor. data: { email, name, language, captcha_token }. */
    email(key, token, data) { return this.#client.post(`${webchatPath(key)}/email`, data, identity(token)); }
    /** data: { email, code }. */
    confirm(key, token, data) { return this.#client.post(`${webchatPath(key)}/confirm`, data, identity(token)); }
}

const webchatPath = (key) => `/public/webchat/${encodeURIComponent(key)}`;
const identity = (token) => (token ? { 'X-Webchat-Token': token } : null);
