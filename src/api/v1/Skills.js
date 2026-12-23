/** Reference data. */
export default class Skills {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { search }. */
    list(params) { return this.#client.get('/skills', params); }
}
