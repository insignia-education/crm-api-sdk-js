/** Calls members write down. */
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
}
