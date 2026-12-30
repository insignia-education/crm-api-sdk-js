/** "Sign in with Zaarpa" on another site, as the signed-in person meets it: who is asking, their answer, undoing it. */
export default class Connect {
    #client;
    constructor(client) { this.#client = client; }

    /**
     * params: the OAuth request the site sent the person with. Resolves with { app, redirect_host, scopes,
     * organizations: [{ id, name }], known }.
     */
    request(params)   { return this.#client.get('/connect/request', params); }
    /** data: the same request with { approve, share: ['customers'], organization_id }. Resolves with { redirect_url }. */
    answer(data)      { return this.#client.post('/connect/answer', data); }
    /** The sites the person signed in to: [{ id, name, scopes, organizations, last_at }]. */
    connected()       { return this.#client.get('/connect/connected'); }
    disconnect(appId) { return this.#client.del(`/connect/connected/${appId}`); }
}
