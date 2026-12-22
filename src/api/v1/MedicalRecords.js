/** A customer's medical records, kept by an organization. */
export default class MedicalRecords {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/medical-records`); }
    create(organizationId, customerId, data) { return this.#client.put(`/organizations/${organizationId}/customers/${customerId}/medical-records`, data); }
    edit(organizationId, customerId, recordId, data) { return this.#client.patch(`/organizations/${organizationId}/customers/${customerId}/medical-records/${recordId}`, data); }
    delete(organizationId, customerId, recordId) { return this.#client.del(`/organizations/${organizationId}/customers/${customerId}/medical-records/${recordId}`); }
}
