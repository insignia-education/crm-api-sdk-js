/** The platform's settings, for super admins. */
export default class StaffSettings {
    #client;
    constructor(client) { this.#client = client; }

    /** { forward_webhooks, forward_webhooks_url: null where there is no environment to forward to } */
    get() { return this.#client.get(`/staff/settings`); }
    /** data: { forward_webhooks } */
    save(data) { return this.#client.patch(`/staff/settings`, data); }
}
