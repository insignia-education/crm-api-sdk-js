/** An organization's purchases of credit packs, its payments, and its seat and storage subscriptions. */
export default class Billing {
    #client;
    constructor(client) { this.#client = client; }

    /** A page of the payments already verified or rejected, newest first. params: { page, per_page }, per_page at most 100. */
    historicPayments(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/payments/historic`, params); }
    /** A page of the payments still to be verified or rejected. params as in historicPayments. */
    pendingPayments(organizationId, params)  { return this.#client.get(`/organizations/${organizationId}/payments/pending`, params); }
    /**
     * A page of the organization's payments, newest first, whatever their status. params: { status: 'pending'|'verified'|
     * 'rejected'|'expired', type_id, method_id, from, to (Y-m-d), q (id, reference or coupon), page, per_page }.
     */
    payments(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/payments/search`, params); }
    /** One payment: its items, discounts, timeline and the others paid with it. */
    payment(organizationId, paymentId) { return this.#client.get(`/organizations/${organizationId}/payments/${paymentId}/detail`); }
    /** Administrators only, as rejectPayment. */
    verifyPayment(organizationId, paymentId) { return this.#client.post(`/organizations/${organizationId}/payments/${paymentId}/verify`); }
    /** data: { note }. */
    rejectPayment(organizationId, paymentId, data) { return this.#client.post(`/organizations/${organizationId}/payments/${paymentId}/reject`, data); }

    /** Seats and storage paid by the month: what is paid, until when, and the price. */
    subscriptions(organizationId) { return this.#client.get(`/organizations/${organizationId}/subscriptions`); }
    /** What a purchase would cost, month by month, with its discounts. data: { type: 'users'|'storage', quantity, months, coupons }. */
    quoteSubscription(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/subscriptions/quote`, data); }
    /** Buys it. data: as quoteSubscription plus { success_url, cancel_url }. Send the buyer to `url`; without one it is already paid. */
    checkoutSubscription(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/subscriptions/checkout`, data); }
    /** The buyer is back. data: { reference }, PayPal's `token` or Stripe's `session_id` in the address. */
    approveSubscription(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/subscriptions/approve`, data); }

    createPaypalOrder(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/paypal/orders`, data); }
    approvePaypalOrder(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/paypal/orders/approve`, data); }
    approvePaypalSubscription(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/paypal/subscriptions/approve`, data); }
    updatePaypalSubscription(organizationId, data) { return this.#client.patch(`/organizations/${organizationId}/paypal/subscriptions`, data); }
    cancelPaypalSubscription(organizationId, data) { return this.#client.del(`/organizations/${organizationId}/paypal/subscriptions`, data); }
    createStripeCheckout(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/stripe/checkout`, data); }
    approveStripeCheckout(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/stripe/checkout/approve`, data); }
    createStripeSubscription(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/stripe/subscriptions`, data); }
    approveStripeSubscription(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/stripe/subscriptions/approve`, data); }
    updateStripeSubscription(organizationId, data) { return this.#client.patch(`/organizations/${organizationId}/stripe/subscriptions`, data); }
    cancelStripeSubscription(organizationId, data) { return this.#client.del(`/organizations/${organizationId}/stripe/subscriptions`, data); }
}
