/** SMS on the organization's Twilio numbers. Messages are sent like any chat message, with `conversations`. */
export default class Sms {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest) { return `/organizations/${organizationId}/sms/${rest}`; }

    /** data: { text, to }. Resolves to { encoding, characters, segments, send_only, max_segments }. */
    preview(organizationId, data)           { return this.#client.post(this.#path(organizationId, 'preview'), data); }
    /** data: { customer_id, number_id, to }. Resolves to the conversation. */
    startConversation(organizationId, data) { return this.#client.put(this.#path(organizationId, 'conversations'), data); }
}
