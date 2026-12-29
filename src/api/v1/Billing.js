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
    /** Our PDF invoice for a payment with `has_invoice`. params: { lang: 'en'|'es' }. */
    invoicePdf(organizationId, paymentId, params) { return this.#client.download(`/organizations/${organizationId}/payments/${paymentId}/invoice`, { params }); }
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

    /**
     * What credit packs would cost, item by item, with the offers that apply by themselves and the coupons given. data:
     * { messages, conversations, job_postings, products, render_minutes, videos, presentations, images, events, coupons }.
     */
    quotePayment(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/payments/quote`, data); }
    /** Buys credit packs with PayPal. data: as quotePayment. An order of 0 is paid at once: { status: 'paid', payment_id }. */
    createPaypalOrder(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/paypal/orders`, data); }
    approvePaypalOrder(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/paypal/orders/approve`, data); }
    /** The same with Stripe. data: as quotePayment plus { success_url, cancel_url }. Send the buyer to `url`. */
    createStripeCheckout(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/stripe/checkout`, data); }
    approveStripeCheckout(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/stripe/checkout/approve`, data); }
}
