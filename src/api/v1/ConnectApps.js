/** The sites of an organization that offer "Sign in with Zaarpa". data: { name, redirect_uris, enabled }. */
export default class ConnectApps {
    #client;
    constructor(client) { this.#client = client; }

    /** Each with its client_id and the addresses its code needs. */
    list(organizationId)                    { return this.#client.get(`/organizations/${organizationId}/connect-apps`); }
    /** Resolves with client_secret too, only this once. */
    create(organizationId, data)            { return this.#client.put(`/organizations/${organizationId}/connect-apps`, data); }
    edit(organizationId, appId, data)       { return this.#client.patch(`/organizations/${organizationId}/connect-apps/${appId}`, data); }
    regenerateSecret(organizationId, appId) { return this.#client.post(`/organizations/${organizationId}/connect-apps/${appId}/regenerate-secret`); }
    delete(organizationId, appId)           { return this.#client.del(`/organizations/${organizationId}/connect-apps/${appId}`); }
}
