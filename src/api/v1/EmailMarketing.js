/** Where an organization stands with email campaigns. A broadcast by email has channel 'email', see `broadcasts`. */
export default class EmailMarketing {
    #client;
    constructor(client) { this.#client = client; }

    /**
     * { configured, daily_limit, sent_last_24_hours, messages_per_email, paused_reason (null | 'bounces' |
     * 'complaints'), paused_at, last_30_days: { sent, delivered, bounced, complained, clicked, unsubscribed } }.
     * The footer of a campaign carries the organization's main address, see `organizationAddresses`.
     */
    status(organizationId)     { return this.#client.get(`/organizations/${organizationId}/email-marketing`); }
}
