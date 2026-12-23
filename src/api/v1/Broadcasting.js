/** Live updates. */
export default class Broadcasting {
    #client;
    constructor(client) { this.#client = client; }

    /** Authorizes a private channel: { socket_id, channel_name }. */
    auth(data) { return this.#client.post('/broadcasting/auth', data); }
}
