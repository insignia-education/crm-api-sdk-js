/** Deliveries by Zaarpa drivers: an organization's, and the ones coming to the signed-in customer. */
export default class Deliveries {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { status }. */
    list(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/deliveries`, params); }
    /** data also takes storage_center_ids, in order, and organization_payment_method_id. */
    create(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/deliveries`, data); }
    cancel(organizationId, deliveryId) { return this.#client.post(`/organizations/${organizationId}/deliveries/${deliveryId}/cancel`); }
    /** Which open deliveries go together in each kind of vehicle. data: { delivery_ids }; without them, all. */
    plan(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/deliveries/plan`, data); }
    /** What the business owes its drivers. params: { paid: 1 } for what it already paid. */
    toPay(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/deliveries/to-pay`, params); }
    /** A FormData with delivery_ids[] of one driver, reference and slip. */
    markPaid(organizationId, formData) { return this.#client.upload(`/organizations/${organizationId}/deliveries/paid`, formData); }
    /** The path of the slip of a payment to a driver or a storage center, for download(). */
    slipPath(organizationId, payoutId) { return `/organizations/${organizationId}/payouts/${payoutId}/slip`; }
    /** What a trip costs with each vehicle. params: { km } or { from_lat, from_lng, to_lat, to_lng }, and weight_kg, length_cm, width_cm, height_cm. */
    prices(params) { return this.#client.get(`/delivery-prices`, params); }
    /** The proof photo's path, for download() or url(). */
    proofPath(organizationId, deliveryId) { return `/organizations/${organizationId}/deliveries/${deliveryId}/proof`; }
    mine() { return this.#client.get(`/me/deliveries`); }
    /** data: { rating, comment }. */
    rate(deliveryId, data) { return this.#client.post(`/me/deliveries/${deliveryId}/rating`, data); }
}
