/** Why an organization's leads are lost. */
export default class LostReasons {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/lost-reasons`); }
    /** data: { name }. */
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/lost-reasons`, data); }
    edit(organizationId, reasonId, data) { return this.#client.patch(`/organizations/${organizationId}/lost-reasons/${reasonId}`, data); }
    delete(organizationId, reasonId)     { return this.#client.del(`/organizations/${organizationId}/lost-reasons/${reasonId}`); }
}
