/** An organization's Replicate accounts. */
export default class Replicate {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)           { return this.#client.get(`/organizations/${organizationId}/replicates`); }
    create(organizationId, data)   { return this.#client.post(`/organizations/${organizationId}/replicates`, data); }
    edit(organizationId, replicateId, data) { return this.#client.put(`/organizations/${organizationId}/replicates/${replicateId}`, data); }
    delete(organizationId, replicateId) { return this.#client.del(`/organizations/${organizationId}/replicates/${replicateId}`); }
}
