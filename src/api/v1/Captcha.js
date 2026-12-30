/** The "are you a person" check of an organization's public forms. */
export default class Captcha {
    #client;
    constructor(client) { this.#client = client; }

    /**
     * What a visitor solves; no session. params: { host: where the page is }. Resolves to { provider: "turnstile" | "recaptcha", site_key }
     * (null: the site's own key) or { provider: "image", id, image }, whose captcha_token is `image:<id>:<code typed>`.
     */
    challenge(username, params) { return this.#client.get(`/public/${encodeURIComponent(username)}/captcha`, params); }

    /** The organization's own keys, or null. The secret is never answered. */
    get(organizationId)         { return this.#client.get(`/organizations/${organizationId}/captcha`); }
    /** data: { provider: "turnstile" | "recaptcha", site_key, secret_key: only when it changes }. */
    save(organizationId, data)  { return this.#client.put(`/organizations/${organizationId}/captcha`, data); }
    delete(organizationId)      { return this.#client.del(`/organizations/${organizationId}/captcha`); }
}
