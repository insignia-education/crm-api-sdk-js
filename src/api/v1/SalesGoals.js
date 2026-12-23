/** Monthly sales goals and how far along they are. */
export default class SalesGoals {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/goals${rest}`; }

    /** { month, goals: [{ id, metric, user, pipeline, currency, target, progress }] }. params: { month: 'YYYY-MM' }. */
    list(organizationId, params)         { return this.#client.get(this.#path(organizationId), params); }
    /** data: { month, metric: 'amount_won' | 'leads_won' | 'new_leads', target, user_id, pipeline_id, currency_id }. */
    create(organizationId, data)         { return this.#client.put(this.#path(organizationId), data); }
    /** data: { target }. */
    edit(organizationId, goalId, data)   { return this.#client.patch(this.#path(organizationId, `/${goalId}`), data); }
    delete(organizationId, goalId)       { return this.#client.del(this.#path(organizationId, `/${goalId}`)); }
    /** What was changed about months that had ended. params: { month }. */
    changes(organizationId, params)      { return this.#client.get(this.#path(organizationId, '/changes'), params); }
}
