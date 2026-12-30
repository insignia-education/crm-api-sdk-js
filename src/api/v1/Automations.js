/**
 * An organization's automations: when something happens ({ trigger, trigger_config, conditions }), do something
 * (actions, or a flow of steps).
 */
export default class Automations {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                     { return this.#client.get(`/organizations/${organizationId}/automations`); }
    create(organizationId, data)             { return this.#client.post(`/organizations/${organizationId}/automations`, data); }
    edit(organizationId, automationId, data) { return this.#client.put(`/organizations/${organizationId}/automations/${automationId}`, data); }
    delete(organizationId, automationId)     { return this.#client.del(`/organizations/${organizationId}/automations/${automationId}`); }
    runs(organizationId, automationId)       { return this.#client.get(`/organizations/${organizationId}/automations/${automationId}/runs`); }
    /** How many open chats a rule on messages would match, as { count }. data: { platforms, keywords, from }. */
    matches(organizationId, data)            { return this.#client.post(`/organizations/${organizationId}/automations/matches`, data); }
    /** Closes, or sends to spam, the open chats that a rule that does so matches. Resolves to { count }. */
    apply(organizationId, automationId)      { return this.#client.post(`/organizations/${organizationId}/automations/${automationId}/apply`); }
    /** What the automation would do with one lead, without doing it. data: { lead_id }. */
    test(organizationId, automationId, data) { return this.#client.post(`/organizations/${organizationId}/automations/${automationId}/test`, data); }
}
