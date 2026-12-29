/**
 * Booking without an account. A booking's private link token is the only key to it. A time that is no longer free
 * fails with status 409 and the free ones in data.errors.slots.
 */
export default class PublicBooking {
    #client;
    constructor(client) { this.#client = client; }

    #type(username, slug) { return `/public/${encodeURIComponent(username)}/booking-types/${encodeURIComponent(slug)}`; }
    #link(linkToken)      { return `/public/bookings/${encodeURIComponent(linkToken)}`; }

    /** { time_zone, types }. */
    types(username) { return this.#client.get(`/public/${encodeURIComponent(username)}/booking-types`); }
    /** One type, also a member's own: with `member` ({ name, slug }), null for the organization's. */
    type(username, slug) { return this.#client.get(this.#type(username, slug)); }
    /** What is on a member's own meeting link: { name, slug, types }. */
    member(username, slug) { return this.#client.get(`/public/${encodeURIComponent(username)}/booking-members/${encodeURIComponent(slug)}`); }
    /** Free times, at most 31 days. params: { from, to, time_zone }. */
    slots(username, slug, params) { return this.#client.get(`${this.#type(username, slug)}/slots`, params); }
    /**
     * After confirming the email: the members one may choose and when. data: { token (from publicContact.confirm),
     * from, to, time_zone, user_id }.
     */
    options(username, slug, data) { return this.#client.post(`${this.#type(username, slug)}/options`, data); }
    /** data: { token, starts_at, user_id, time_zone }. Resolves to { booking, link_token, url }. */
    book(username, slug, data)    { return this.#client.post(`${this.#type(username, slug)}/bookings`, data); }

    get(linkToken)            { return this.#client.get(this.#link(linkToken)); }
    /** params: { from, to, time_zone, user_id }. */
    linkSlots(linkToken, params) { return this.#client.get(`${this.#link(linkToken)}/slots`, params); }
    /** data: { starts_at, time_zone, user_id }. */
    move(linkToken, data)     { return this.#client.post(`${this.#link(linkToken)}/move`, data); }
    /** data: { reason }. */
    cancel(linkToken, data)   { return this.#client.post(`${this.#link(linkToken)}/cancel`, data); }
}
