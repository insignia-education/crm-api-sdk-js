/** An organization's HeyGen accounts. */
export default class Heygen {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)           { return this.#client.get(`/organizations/${organizationId}/heygens`); }
    create(organizationId, data)   { return this.#client.post(`/organizations/${organizationId}/heygens`, data); }
    edit(organizationId, heygenId, data) { return this.#client.put(`/organizations/${organizationId}/heygens/${heygenId}`, data); }
    delete(organizationId, heygenId) { return this.#client.del(`/organizations/${organizationId}/heygens/${heygenId}`); }
}
