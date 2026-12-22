/** A web form as a visitor meets it. No session. */
export default class PublicForms {
    #client;
    constructor(client) { this.#client = client; }

    /** { organization, title, intro, fields, consent_text, success_message, redirect_url, trap_field, captcha_action }, and allowed_sites when only those may frame it. */
    get(username, slug)          { return this.#client.get(`/public/${encodeURIComponent(username)}/forms/${encodeURIComponent(slug)}`); }
    /** data: { fields, consent, captcha_token, page_url, entry_id (the site page it is in), [trap_field] }. */
    submit(username, slug, data) { return this.#client.post(`/public/${encodeURIComponent(username)}/forms/${encodeURIComponent(slug)}/submit`, data); }
}
