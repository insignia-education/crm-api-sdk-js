/** Limits on automated messages: { quiet_start, quiet_end ('HH:MM' or null), daily_promotional_limit }. */
export default class MessagingSettings {
    #client;
    constructor(client) { this.#client = client; }

    get(organizationId)        { return this.#client.get(`/organizations/${organizationId}/messaging-settings`); }
    /** What is left out stays. */
    save(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/messaging-settings`, data); }
}
