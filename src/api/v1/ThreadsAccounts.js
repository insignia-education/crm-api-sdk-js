/** The Threads accounts an organization has connected. */
export default class ThreadsAccounts {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/threads`, params); }
    connect(organizationId, data)    { return this.#client.post(`/organizations/${organizationId}/threads/connect`, data); }
    delete(organizationId, threadId) { return this.#client.del(`/organizations/${organizationId}/threads/${threadId}`); }
    /** Places a post can be tagged with. params: { q }. */
    locations(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/threads-locations`, params); }
}
