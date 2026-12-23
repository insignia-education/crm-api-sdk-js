/** A customer's addresses, as an organization sees them. */
export default class CustomerAddresses {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/addresses`); }
    accessGrants(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/address-access`); }
    requestAccess(organizationId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/address-access`, data); }
    revokeAccess(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/address-access/${grantId}/revoke`); }
    shareQr(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/address-access/${grantId}/share/qr`); }
    shareEmail(organizationId, customerId, grantId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/address-access/${grantId}/share/email`, data); }
    shareLink(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/address-access/${grantId}/share/link`); }
}
