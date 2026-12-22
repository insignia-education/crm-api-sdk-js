/** A customer's identity documents, as an organization sees them. */
export default class CustomerDocuments {
    #client;
    constructor(client) { this.#client = client; }

    /** The kinds of document a customer can be asked for. */
    types() { return this.#client.get('/document-types'); }
    list(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/documents`); }
    accessGrants(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/document-access`); }
    requestAccess(organizationId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/document-access`, data); }
    revokeAccess(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/document-access/${grantId}/revoke`); }
}
