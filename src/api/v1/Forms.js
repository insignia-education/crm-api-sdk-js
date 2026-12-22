/**
 * Web forms. data: { name, title, intro, consent_text, fields: [{ type, label, key, required, options }], slug,
 * pipeline_id, stage_id, user_id, by_turns, enabled, success_message, redirect_url,
 * allowed_sites }.
 */
export default class Forms {
    #client;
    constructor(client) { this.#client = client; }

    /** Each with its url and embed_url. */
    list(organizationId)               { return this.#client.get(`/organizations/${organizationId}/forms`); }
    get(organizationId, formId)        { return this.#client.get(`/organizations/${organizationId}/forms/${formId}`); }
    create(organizationId, data)       { return this.#client.put(`/organizations/${organizationId}/forms`, data); }
    edit(organizationId, formId, data) { return this.#client.patch(`/organizations/${organizationId}/forms/${formId}`, data); }
    delete(organizationId, formId)     { return this.#client.del(`/organizations/${organizationId}/forms/${formId}`); }
    /** A page of what visitors sent. params: { page, per_page }. */
    submissions(organizationId, formId, params) { return this.#client.get(`/organizations/${organizationId}/forms/${formId}/submissions`, params); }
}
