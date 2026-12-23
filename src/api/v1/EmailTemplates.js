/**
 * What campaigns say. A template: { id, name, subject, language: 'en' | 'es', blocks, created_at, updated_at }; a
 * block is { type: 'text', text }, { type: 'image', url, alt, link } or { type: 'button', text, url }.
 */
export default class EmailTemplates {
    #client;
    constructor(client) { this.#client = client; }

    /** A page, newest first. params: { page, per_page }. */
    list(organizationId, params)           { return this.#client.get(`/organizations/${organizationId}/email-templates`, params); }
    get(organizationId, templateId)        { return this.#client.get(`/organizations/${organizationId}/email-templates/${templateId}`); }
    /** data: { name, subject, language, blocks }. */
    create(organizationId, data)           { return this.#client.put(`/organizations/${organizationId}/email-templates`, data); }
    edit(organizationId, templateId, data) { return this.#client.patch(`/organizations/${organizationId}/email-templates/${templateId}`, data); }
    delete(organizationId, templateId)     { return this.#client.del(`/organizations/${organizationId}/email-templates/${templateId}`); }
    /**
     * data: { subject, language, blocks }. Resolves to { subject, html, text } as a contact would get it; nothing is
     * sent. Show html in a sandboxed frame.
     */
    preview(organizationId, data)          { return this.#client.post(`/organizations/${organizationId}/email-templates/preview`, data); }
}
