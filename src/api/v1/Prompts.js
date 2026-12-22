/** An organization's library of prompts. */
export default class Prompts {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)           { return this.#client.get(`/organizations/${organizationId}/prompts`); }
    create(organizationId, data)   { return this.#client.post(`/organizations/${organizationId}/prompts`, data); }
    edit(organizationId, promptId, data) { return this.#client.put(`/organizations/${organizationId}/prompts/${promptId}`, data); }
    delete(organizationId, promptId) { return this.#client.del(`/organizations/${organizationId}/prompts/${promptId}`); }
}
