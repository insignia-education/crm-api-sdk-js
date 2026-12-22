/** The accounts the signed-in member connected for themself inside an organization. */
export default class MyConnectors {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                  { return this.#client.get(`/organizations/${organizationId}/me/connectors`); }
    /** Starts Google's sign-in to connect the member's calendar. */
    connectGoogleCalendar(organizationId) { return this.#client.post(`/organizations/${organizationId}/me/connectors/google-calendar`); }
    delete(organizationId, connectorId)   { return this.#client.del(`/organizations/${organizationId}/me/connectors/${connectorId}`); }
    /** params: { from, to }. */
    events(organizationId, connectorId, params)    { return this.#client.get(`/organizations/${organizationId}/me/connectors/${connectorId}/events`, params); }
    createEvent(organizationId, connectorId, data) { return this.#client.post(`/organizations/${organizationId}/me/connectors/${connectorId}/events`, data); }
}
