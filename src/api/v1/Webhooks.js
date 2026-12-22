/** The addresses an organization is told about events at. */
export default class Webhooks {
    #client;
    constructor(client) { this.#client = client; }

    /** The events that can be subscribed to. */
    events()                              { return this.#client.get('/webhooks/events'); }
    list(organizationId, params)          { return this.#client.get(`/organizations/${organizationId}/webhooks`, params); }
    create(organizationId, data)          { return this.#client.put(`/organizations/${organizationId}/webhooks`, data); }
    edit(organizationId, webhookId, data) { return this.#client.patch(`/organizations/${organizationId}/webhooks/${webhookId}`, data); }
    toggle(organizationId, webhookId)     { return this.#client.post(`/organizations/${organizationId}/webhooks/${webhookId}/toggle`); }
    regenerateSecret(organizationId, webhookId) { return this.#client.post(`/organizations/${organizationId}/webhooks/${webhookId}/regenerate-secret`); }
    delete(organizationId, webhookId)     { return this.#client.del(`/organizations/${organizationId}/webhooks/${webhookId}`); }
}
