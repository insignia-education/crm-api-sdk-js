/** Deliveries by Zubi drivers: an organization's, and the ones coming to the signed-in customer. */
export default class Deliveries {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { status }. */
    list(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/deliveries`, params); }
    create(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/deliveries`, data); }
    cancel(organizationId, deliveryId) { return this.#client.post(`/organizations/${organizationId}/deliveries/${deliveryId}/cancel`); }
    /** Which open deliveries go together in each kind of vehicle. data: { delivery_ids }; without them, all. */
    plan(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/deliveries/plan`, data); }
    /** What the business owes its drivers. params: { paid: 1 } for what it already paid. */
    toPay(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/deliveries/to-pay`, params); }
    /** data: { delivery_ids, reference }. */
    markPaid(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/deliveries/paid`, data); }
    /** The proof photo's path, for download() or url(). */
    proofPath(organizationId, deliveryId) { return `/organizations/${organizationId}/deliveries/${deliveryId}/proof`; }
    mine() { return this.#client.get(`/me/deliveries`); }
    /** data: { rating, comment }. */
    rate(deliveryId, data) { return this.#client.post(`/me/deliveries/${deliveryId}/rating`, data); }
}
