/** The email accounts an organization has connected. */
export default class EmailAccounts {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/emails`, params); }
    create(organizationId, data)        { return this.#client.put(`/organizations/${organizationId}/emails`, data); }
    edit(organizationId, emailId, data) { return this.#client.patch(`/organizations/${organizationId}/emails/${emailId}`, data); }
    toggle(organizationId, emailId)     { return this.#client.post(`/organizations/${organizationId}/emails/${emailId}/toggle`); }
    test(organizationId, emailId)       { return this.#client.post(`/organizations/${organizationId}/emails/${emailId}/test`); }
    delete(organizationId, emailId)     { return this.#client.del(`/organizations/${organizationId}/emails/${emailId}`); }
}
