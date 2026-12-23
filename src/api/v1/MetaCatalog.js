/** The organization's product catalog at Meta. */
export default class MetaCatalog {
    #client;
    constructor(client) { this.#client = client; }

    get(organizationId)           { return this.#client.get(`/organizations/${organizationId}/meta-catalog`); }
    connect(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/meta-catalog`, data); }
    sync(organizationId)          { return this.#client.post(`/organizations/${organizationId}/meta-catalog/sync`); }
    disconnect(organizationId)    { return this.#client.del(`/organizations/${organizationId}/meta-catalog`); }
}
