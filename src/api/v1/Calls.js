/** The call log, and calls through the organization's Twilio numbers. */
export default class Calls {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/calls${rest}`; }

    /** A page, newest first. params: { user_id (0: nobody's), direction, customer_id, lead_id, from, to, page, per_page }. */
    list(organizationId, params)        { return this.#client.get(this.#path(organizationId), params); }
    get(organizationId, callId)         { return this.#client.get(this.#path(organizationId, `/${callId}`)); }
    /** data: { direction: 'in' | 'out', customer_id, lead_id, user_id, number, started_at, duration, result, notes, recording_file_id }. */
    create(organizationId, data)        { return this.#client.put(this.#path(organizationId), data); }
    edit(organizationId, callId, data)  { return this.#client.patch(this.#path(organizationId, `/${callId}`), data); }
    delete(organizationId, callId)      { return this.#client.del(this.#path(organizationId, `/${callId}`)); }

    /** { token, identity, expires_in } for the Twilio Voice SDK in a browser. */
    token(organizationId)               { return this.#client.post(this.#path(organizationId, '/token')); }
    /**
     * data: { customer_id, number_id, to, by: 'member' | 'agent', agent_id }. Resolves to { call, params }: by a
     * member, connect the browser with params; by an agent, the call is already being placed.
     */
    outbound(organizationId, data)      { return this.#client.post(this.#path(organizationId, '/outbound'), data); }
    /** Moves a live agent call to members. data: { user_id }, without it the caller. */
    transfer(organizationId, callId, data) { return this.#client.post(this.#path(organizationId, `/${callId}/transfer`), data); }
    hangup(organizationId, callId)      { return this.#client.post(this.#path(organizationId, `/${callId}/hangup`)); }
    /** The audio, as a Blob. */
    recording(organizationId, callId)   { return this.#client.download(this.#path(organizationId, `/${callId}/recording`)); }
    /** { transcript: [{ role, message, seconds }], summary }. */
    transcript(organizationId, callId)  { return this.#client.get(this.#path(organizationId, `/${callId}/transcript`)); }
}
