/** An organization's permission to see a customer's medical records. */
export default class MedicalAccess {
    #client;
    constructor(client) { this.#client = client; }

    accessGrants(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/medical-access`); }
    requestAccess(organizationId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/medical-access`, data); }
    revokeAccess(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/medical-access/${grantId}/revoke`); }
    shareQr(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/medical-access/${grantId}/share/qr`); }
    shareEmail(organizationId, customerId, grantId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/medical-access/${grantId}/share/email`, data); }
    shareLink(organizationId, customerId, grantId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/medical-access/${grantId}/share/link`); }
}
