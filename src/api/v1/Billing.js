/** An organization's purchases of credit packs, and its seat and storage subscriptions. */
export default class Billing {
    #client;
    constructor(client) { this.#client = client; }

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
