/** Google's sign-in, shared by the connectors that use it. */
export default class Google {
    #client;
    constructor(client) { this.#client = client; }

    /** Finishes the connection that started the sign-in, with its { state, code }. */
    callback(data) { return this.#client.post('/google/callback', data); }
}
