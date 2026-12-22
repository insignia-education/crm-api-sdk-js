/** Reference data. */
export default class Countries {
    #client;
    constructor(client) { this.#client = client; }

    list(params)   { return this.#client.get('/countries', params); }
    get(countryId) { return this.#client.get(`/countries/${countryId}`); }
}
