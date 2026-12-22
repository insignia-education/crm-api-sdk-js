/** Staff notes on contacts, leads and companies. The text is plain. */
export default class Notes {
    #client;
    constructor(client) { this.#client = client; }

    /** A page of notes, pinned first. params: { customer_id, lead_id or company_id (at least one), page, per_page }. */
    list(organizationId, params)       { return this.#client.get(`/organizations/${organizationId}/notes`, params); }
    /** data: { text, customer_id, lead_id, company_id }. */
    create(organizationId, data)       { return this.#client.put(`/organizations/${organizationId}/notes`, data); }
    /** data: { text }. */
    edit(organizationId, noteId, data) { return this.#client.patch(`/organizations/${organizationId}/notes/${noteId}`, data); }
    delete(organizationId, noteId)     { return this.#client.del(`/organizations/${organizationId}/notes/${noteId}`); }
    pin(organizationId, noteId)        { return this.#client.post(`/organizations/${organizationId}/notes/${noteId}/pin`); }
    unpin(organizationId, noteId)      { return this.#client.post(`/organizations/${organizationId}/notes/${noteId}/unpin`); }
}
