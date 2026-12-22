/** Organizations of the signed-in user. */
export default class Organizations {
    #client;
    constructor(client) { this.#client = client; }

    mine(params)                    { return this.#client.get('/organizations/mine', params); }
    /** Users and customers of the organization matching { q }. */
    search(organizationId, params)  { return this.#client.get(`/organizations/${organizationId}/search`, params); }
}
