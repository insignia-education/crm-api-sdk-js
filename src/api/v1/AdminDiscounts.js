/**
 * Coupons and offers. Administrators only. kind: 'coupons' or 'offers'. `percent` goes from 0 to 100.
 *
 * A coupon or offer: { cod, title, payment_method_id, currency_id, max_months, items: [{ payment_item_type_id, percent, amount }],
 * partner_ids },
 * a coupon also { uses_left, expires_at } and an offer { enabled, date_start, date_end, next_date_start, next_date_end, user_ids, organization_ids }.
 */
export default class AdminDiscounts {
    #client;
    constructor(client) { this.#client = client; }

    /** What the forms choose from: { payment_item_types, payment_methods, currencies }. */
    options()              { return this.#client.get('/admin/discounts/options'); }
    /** Users, organizations and partners it can be for. params: { q }. */
    targets(params)        { return this.#client.get('/admin/discounts/targets', params); }
    /** A page, newest first. params: { q, page, per_page }. */
    list(kind, params)     { return this.#client.get(`/admin/discounts/${kind}`, params); }
    get(kind, id)          { return this.#client.get(`/admin/discounts/${kind}/${id}`); }
    create(kind, data)     { return this.#client.post(`/admin/discounts/${kind}`, data); }
    /** Takes the whole coupon or offer, not only what changed. */
    edit(kind, id, data)   { return this.#client.patch(`/admin/discounts/${kind}/${id}`, data); }
    delete(kind, id)       { return this.#client.del(`/admin/discounts/${kind}/${id}`); }
}
