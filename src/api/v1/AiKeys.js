/** An organization's own keys for AI providers. */
export default class AiKeys {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { provider }. */
    list(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/ai-keys`, params); }
    create(organizationId, data)        { return this.#client.post(`/organizations/${organizationId}/ai-keys`, data); }
    edit(organizationId, keyId, data)   { return this.#client.put(`/organizations/${organizationId}/ai-keys/${keyId}`, data); }
    delete(organizationId, keyId)       { return this.#client.del(`/organizations/${organizationId}/ai-keys/${keyId}`); }
}
