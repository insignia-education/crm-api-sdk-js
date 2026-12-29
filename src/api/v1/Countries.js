/** Reference data. */
export default class Countries {
    #client;
    constructor(client) { this.#client = client; }

    list(params)   { return this.#client.get('/countries', params); }
    get(countryId) { return this.#client.get(`/countries/${countryId}`); }
    /** Its banks, to say where money goes. params: { country_id }; without it, of every country that has them. */
    banks(params)  { return this.#client.get('/banks', params); }
}
