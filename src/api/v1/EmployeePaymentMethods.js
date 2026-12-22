/** How an organization pays its employees. */
export default class EmployeePaymentMethods {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId) { return this.#client.get(`/organizations/${organizationId}/employee-payment-methods`); }
    create(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/employee-payment-methods`, data); }
    edit(organizationId, methodId, data) { return this.#client.patch(`/organizations/${organizationId}/employee-payment-methods/${methodId}`, data); }
    delete(organizationId, methodId) { return this.#client.del(`/organizations/${organizationId}/employee-payment-methods/${methodId}`); }
}
