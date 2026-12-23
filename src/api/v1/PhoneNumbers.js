/** The numbers of the organization's Twilio account and who answers each. */
export default class PhoneNumbers {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/phone-numbers${rest}`; }

    list(organizationId)                 { return this.#client.get(this.#path(organizationId)); }
    /** Reads the account's numbers again. */
    sync(organizationId)                 { return this.#client.post(this.#path(organizationId, '/sync')); }
    /** data: { title, connected, answered_by: 'people' | 'agent' | 'agent_then_people', agent_id, member_ids, hours: [{ day, from, to }], recording, announcement, language }. */
    edit(organizationId, numberId, data) { return this.#client.patch(this.#path(organizationId, `/${numberId}`), data); }
}
