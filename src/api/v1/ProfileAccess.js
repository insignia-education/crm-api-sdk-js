/** Permission for an organization to see a person's profile. */
export default class ProfileAccess {
    #client;
    constructor(client) { this.#client = client; }

    /** The signed-in person's grants. */
    mine() { return this.#client.get(`/me/profile-access`); }
    /** Requests and approves { organization_id, categories } in one go. */
    grant(data) { return this.#client.put(`/me/profile-access`, data); }
    approve(grantId, data) { return this.#client.post(`/me/profile-access/${grantId}/approve`, data); }
    deny(grantId) { return this.#client.post(`/me/profile-access/${grantId}/deny`); }
    revoke(grantId) { return this.#client.post(`/me/profile-access/${grantId}/revoke`); }
    /** An organization's side, for one of its customers. */
    customerList(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/profile-access`); }
    request(organizationId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/profile-access`, data); }
    customerRevoke(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/profile-access/${grantId}/revoke`); }
}
