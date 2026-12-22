/** Platform-wide figures, for administrators. */
export default class AdminStatistics {
    #client;
    constructor(client) { this.#client = client; }

    subscriptions() { return this.#client.get('/admin/statistics/subscriptions'); }
    conversations() { return this.#client.get('/admin/statistics/conversations'); }
}
