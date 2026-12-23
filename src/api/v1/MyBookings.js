/**
 * The signed-in person's bookings, at every organization. A time that is no longer free fails with status 409 and
 * the free ones in data.errors.slots.
 */
export default class MyBookings {
    #client;
    constructor(client) { this.#client = client; }

    /** A page. params: { page, per_page }. */
    list(params)    { return this.#client.get('/me/bookings', params); }
    get(bookingId)  { return this.#client.get(`/me/bookings/${bookingId}`); }
    /** params: { organization (username), type (slug), from, to, time_zone, user_id }. */
    options(params) { return this.#client.get('/me/bookings/options', params); }
    /** data: { organization, type, starts_at, user_id, time_zone, language }. Resolves to the booking. */
    create(data)    { return this.#client.post('/me/bookings', data); }
    /** params: { from, to, time_zone, user_id }. */
    slots(bookingId, params) { return this.#client.get(`/me/bookings/${bookingId}/slots`, params); }
    /** data: { starts_at, time_zone, user_id }. */
    move(bookingId, data)    { return this.#client.post(`/me/bookings/${bookingId}/move`, data); }
    /** data: { reason }. */
    cancel(bookingId, data)  { return this.#client.post(`/me/bookings/${bookingId}/cancel`, data); }
}
