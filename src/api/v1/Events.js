/** An organization's calendar. */
export default class Events {
    #client;
    constructor(client) { this.#client = client; }

    /** Occurrences overlapping { from, to }, as ISO dates, with recurring events expanded. */
    list(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/events`, params); }
    get(organizationId, eventId)         { return this.#client.get(`/organizations/${organizationId}/events/${eventId}`); }
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/events`, data); }
    edit(organizationId, eventId, data)  { return this.#client.patch(`/organizations/${organizationId}/events/${eventId}`, data); }
    delete(organizationId, eventId)      { return this.#client.del(`/organizations/${organizationId}/events/${eventId}`); }
    /** Customers who can be invited, matching { search }. */
    customers(organizationId, params)    { return this.#client.get(`/organizations/${organizationId}/events/customers`, params); }
}
