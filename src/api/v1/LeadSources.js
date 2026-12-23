/**
 * Private addresses other systems send leads to. data: { name, pipeline_id, stage_id, user_id, by_turns, enabled }.
 * A source's address is answered only when it is created and when it is replaced.
 */
export default class LeadSources {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/lead-sources`); }
    /** Resolves to the source with its url. */
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/lead-sources`, data); }
    edit(organizationId, sourceId, data) { return this.#client.patch(`/organizations/${organizationId}/lead-sources/${sourceId}`, data); }
    delete(organizationId, sourceId)     { return this.#client.del(`/organizations/${organizationId}/lead-sources/${sourceId}`); }
    /** A new url; the old one stops working. */
    replaceToken(organizationId, sourceId) { return this.#client.post(`/organizations/${organizationId}/lead-sources/${sourceId}/token`); }
    /** A page of what was received. params: { page, per_page }. */
    entries(organizationId, sourceId, params) { return this.#client.get(`/organizations/${organizationId}/lead-sources/${sourceId}/entries`, params); }
}
