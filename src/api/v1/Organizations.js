/** Organizations of the signed-in user, and the settings of one. */
export default class Organizations {
    #client;
    constructor(client) { this.#client = client; }

    mine(params)                    { return this.#client.get('/organizations/mine', params); }
    /** { users, customers, leads, companies } of the organization matching { q }. */
    search(organizationId, params)  { return this.#client.get(`/organizations/${organizationId}/search`, params); }
    /** Whether { username } is free, or already belongs to { organization_id }. Resolves with { available }. */
    checkUsername(params)           { return this.#client.get('/organizations/check-username', params); }
    /** What anyone may see of the organization with this username. */
    publicProfile(username)         { return this.#client.get(`/organizations/public/${username}`); }
    list(params)                    { return this.#client.get('/organizations', params); }
    get(organizationId)             { return this.#client.get(`/organizations/${organizationId}`); }
    create(data)                    { return this.#client.put('/organizations', data); }
    edit(organizationId, data)      { return this.#client.patch(`/organizations/${organizationId}`, data); }
    storage(organizationId)         { return this.#client.get(`/organizations/${organizationId}/storage`); }
    /** Usage of conversations, messages and storage, and how the organization is warned about it. */
    billingAlerts(organizationId)         { return this.#client.get(`/organizations/${organizationId}/billing-alerts`); }
    setBillingAlerts(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/billing-alerts`, data); }
    /** The getting started list: { hidden, steps: [{ step, done }] }. Needs can_edit_organization_data. */
    onboarding(organizationId)            { return this.#client.get(`/organizations/${organizationId}/onboarding`); }
    /** data: { hidden }. */
    editOnboarding(organizationId, data)  { return this.#client.patch(`/organizations/${organizationId}/onboarding`, data); }
}
