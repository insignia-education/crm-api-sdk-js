/** The places of an organization. */
export default class OrganizationAddresses {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                    { return this.#client.get(`/organizations/${organizationId}/addresses`); }
    /** data may carry is_main: the address marked as main; the others are unmarked. */
    create(organizationId, data)            { return this.#client.put(`/organizations/${organizationId}/addresses`, data); }
    edit(organizationId, addressId, data)   { return this.#client.patch(`/organizations/${organizationId}/addresses/${addressId}`, data); }
    /** Puts the pin at { lat, lng }. */
    setPlace(organizationId, addressId, data) { return this.#client.put(`/organizations/${organizationId}/addresses/${addressId}/place`, data); }
    delete(organizationId, addressId)       { return this.#client.del(`/organizations/${organizationId}/addresses/${addressId}`); }
}
