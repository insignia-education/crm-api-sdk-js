/** The Instagram accounts an organization has connected. */
export default class InstagramAccounts {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, params)            { return this.#client.get(`/organizations/${organizationId}/instagram`, params); }
    create(organizationId, data)            { return this.#client.put(`/organizations/${organizationId}/instagram`, data); }
    edit(organizationId, instagramId, data) { return this.#client.patch(`/organizations/${organizationId}/instagram/${instagramId}`, data); }
    delete(organizationId, instagramId, data) { return this.#client.del(`/organizations/${organizationId}/instagram/${instagramId}`, data); }
    upcomingEvents(organizationId, accountId)            { return this.#client.get(`/organizations/${organizationId}/instagram-accounts/${accountId}/upcoming-events`); }
    createUpcomingEvent(organizationId, accountId, data) { return this.#client.post(`/organizations/${organizationId}/instagram-accounts/${accountId}/upcoming-events`, data); }
    editUpcomingEvent(organizationId, accountId, eventId, data) { return this.#client.put(`/organizations/${organizationId}/instagram-accounts/${accountId}/upcoming-events/${eventId}`, data); }
    catalogs(organizationId, accountId)         { return this.#client.get(`/organizations/${organizationId}/instagram-accounts/${accountId}/catalogs`); }
    /** params: { catalog_id, q }. */
    products(organizationId, accountId, params) { return this.#client.get(`/organizations/${organizationId}/instagram-accounts/${accountId}/products`, params); }
}
