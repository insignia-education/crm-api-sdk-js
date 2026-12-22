/** An organization's automations. */
export default class Automations {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                     { return this.#client.get(`/organizations/${organizationId}/automations`); }
    create(organizationId, data)             { return this.#client.post(`/organizations/${organizationId}/automations`, data); }
    edit(organizationId, automationId, data) { return this.#client.put(`/organizations/${organizationId}/automations/${automationId}`, data); }
    delete(organizationId, automationId)     { return this.#client.del(`/organizations/${organizationId}/automations/${automationId}`); }
    runs(organizationId, automationId)       { return this.#client.get(`/organizations/${organizationId}/automations/${automationId}/runs`); }
}
