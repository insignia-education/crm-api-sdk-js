/** Conversion events an organization sends to its own analytics and ad accounts. */
export default class Conversions {
    #client;
    constructor(client) { this.#client = client; }

    /** The events that can be sent. */
    events()                                    { return this.#client.get('/conversions/events'); }
    list(organizationId)                        { return this.#client.get(`/organizations/${organizationId}/conversions`); }
    create(organizationId, data)                { return this.#client.put(`/organizations/${organizationId}/conversions`, data); }
    edit(organizationId, destinationId, data)   { return this.#client.patch(`/organizations/${organizationId}/conversions/${destinationId}`, data); }
    toggle(organizationId, destinationId, data) { return this.#client.post(`/organizations/${organizationId}/conversions/${destinationId}/toggle`, data); }
    delete(organizationId, destinationId)       { return this.#client.del(`/organizations/${organizationId}/conversions/${destinationId}`); }
    test(organizationId, destinationId, data)   { return this.#client.post(`/organizations/${organizationId}/conversions/${destinationId}/test`, data); }
    log(organizationId)                         { return this.#client.get(`/organizations/${organizationId}/conversions/log`); }
}
