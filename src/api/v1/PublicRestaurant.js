/** A restaurant's menus and tables, without an account. A reservation's private link token is the only key to it. */
export default class PublicRestaurant {
    #client;
    constructor(client) { this.#client = client; }

    #path(username, rest) { return `/public/${encodeURIComponent(username)}/${rest}`; }

    /** [{ id, name, description, sections: [{ name, description, items }] }]. */
    menus(username)         { return this.#client.get(this.#path(username, 'menus')); }
    /** The rules, the payment methods when a reservation has a price, and the map: { ..., areas }. */
    tables(username)        { return this.#client.get(this.#path(username, 'tables')); }
    /** { time_zone, times: [{ starts_at, table_ids }] }. params: { date, party_size }. */
    times(username, params) { return this.#client.get(this.#path(username, 'tables/times'), params); }
    /**
     * data: { token (from publicContact.confirm), starts_at, party_size, table_id, notes, items: [{ listing_id,
     * variant_id, quantity, note }], organization_payment_method_id }. Resolves to the reservation with its link_token;
     * one that waits for payment has an order whose token opens it (guestOrders.get). A time that is no longer free
     * fails with status 409 and that day's times in data.errors.slots.
     */
    reserve(username, data) { return this.#client.post(this.#path(username, 'tables/reservations'), data); }

    get(linkToken)    { return this.#client.get(`/public/table-reservations/${encodeURIComponent(linkToken)}`); }
    cancel(linkToken) { return this.#client.post(`/public/table-reservations/${encodeURIComponent(linkToken)}/cancel`); }
}
