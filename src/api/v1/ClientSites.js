/** The domains an organization works with Zaarpa from: their pages may call the API with a token, and show its chats. */
export default class ClientSites {
    #client;
    constructor(client) { this.#client = client; }

    /** ['https://example.com', 'https://*.example.com']. */
    list(organizationId)       { return this.#client.get(`/organizations/${organizationId}/client-sites`); }
    /** Replaces the whole list. */
    set(organizationId, sites) { return this.#client.put(`/organizations/${organizationId}/client-sites`, { sites }); }
}
