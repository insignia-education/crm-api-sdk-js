/**
 * A restaurant as its team works with it. Every member sees and works with the reservations and bills; the map, the
 * rules and the menus need can_manage_marketplace. A time or table that is no longer free fails with status 409.
 */
export default class Restaurant {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/restaurant${rest}`; }

    /** { settings, areas: [{ id, name, width, height, tables }] }. */
    get(organizationId) { return this.#client.get(this.#path(organizationId)); }
    /**
     * data: { enabled, hours ({ weekday (1 Monday), start, end }: when a reservation may start), duration, slot_step,
     * arrive_before, hold_minutes, minimum_notice, days_ahead, reservation_price, cancellation_price (0 is free),
     * currency_id, notes }. Times in minutes.
     */
    editSettings(organizationId, data) { return this.#client.patch(this.#path(organizationId, '/settings'), data); }

    /** data: { name, width, height, order }. */
    createArea(organizationId, data)       { return this.#client.put(this.#path(organizationId, '/areas'), data); }
    editArea(organizationId, areaId, data) { return this.#client.patch(this.#path(organizationId, `/areas/${areaId}`), data); }
    deleteArea(organizationId, areaId)     { return this.#client.del(this.#path(organizationId, `/areas/${areaId}`)); }

    /** data: { restaurant_area_id, label, seats, shape: 'round' | 'square' | 'rectangle', x, y, width, height, rotation, enabled }. */
    createTable(organizationId, data)        { return this.#client.put(this.#path(organizationId, '/tables'), data); }
    editTable(organizationId, tableId, data) { return this.#client.patch(this.#path(organizationId, `/tables/${tableId}`), data); }
    deleteTable(organizationId, tableId)     { return this.#client.del(this.#path(organizationId, `/tables/${tableId}`)); }

    menus(organizationId) { return this.#client.get(this.#path(organizationId, '/menus')); }
    /** data: { name, description, enabled, order, sections: [{ name, description, listing_ids }] }. */
    createMenu(organizationId, data)       { return this.#client.put(this.#path(organizationId, '/menus'), data); }
    editMenu(organizationId, menuId, data) { return this.#client.patch(this.#path(organizationId, `/menus/${menuId}`), data); }
    deleteMenu(organizationId, menuId)     { return this.#client.del(this.#path(organizationId, `/menus/${menuId}`)); }

    /** { time_zone, times: [{ starts_at, table_ids }] }. params: { date, party_size }. */
    times(organizationId, params)        { return this.#client.get(this.#path(organizationId, '/times'), params); }
    /** Of one day, or from today on. params: { date }. */
    reservations(organizationId, params) { return this.#client.get(this.#path(organizationId, '/reservations'), params); }
    reservation(organizationId, reservationId) { return this.#client.get(this.#path(organizationId, `/reservations/${reservationId}`)); }
    /** data: { party_size, starts_at or seated: true (they are here), table_id, customer_id, name, notes }. */
    reserve(organizationId, data)        { return this.#client.put(this.#path(organizationId, '/reservations'), data); }
    /** status: 'seated' | 'finished' | 'no_show' | 'cancelled'. */
    setStatus(organizationId, reservationId, status) {
        return this.#client.post(this.#path(organizationId, `/reservations/${reservationId}/status`), { status });
    }

    /** Onto the table's open bill. items: [{ listing_id, variant_id, quantity, note }]. */
    addItems(organizationId, reservationId, items) {
        return this.#client.post(this.#path(organizationId, `/reservations/${reservationId}/items`), { items });
    }
    removeItem(organizationId, reservationId, itemId) {
        return this.#client.del(this.#path(organizationId, `/reservations/${reservationId}/items/${itemId}`));
    }
    /** The team was paid. data: { organization_payment_method_id, reference }. */
    pay(organizationId, reservationId, orderId, data) {
        return this.#client.post(this.#path(organizationId, `/reservations/${reservationId}/orders/${orderId}/pay`), data);
    }
}
