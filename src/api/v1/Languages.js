/** Reference data. */
export default class Languages {
    #client;
    constructor(client) { this.#client = client; }

    list() { return this.#client.get('/languages'); }
}
