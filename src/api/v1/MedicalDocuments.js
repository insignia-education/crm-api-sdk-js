/** A customer's medical files, kept by an organization. */
export default class MedicalDocuments {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/medical-documents`); }
    upload(organizationId, customerId, formData) { return this.#client.upload(`/organizations/${organizationId}/customers/${customerId}/medical-documents`, formData); }
    delete(organizationId, customerId, fileId) { return this.#client.del(`/organizations/${organizationId}/customers/${customerId}/medical-documents/${fileId}`); }
}
