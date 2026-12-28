/** Buying without an account. The order's private token is the only key to it. */
export default class GuestOrders {
    #client;
    constructor(client) { this.#client = client; }

    checkout(data) { return this.#client.post('/marketplace/guest/checkout', data); }
    get(token) { return this.#client.get(`/marketplace/guest/orders/${token}`); }
    uploadProof(token, formData) { return this.#client.upload(`/marketplace/guest/orders/${token}/proof`, formData); }
    /** The same data as marketplace.reviewOrder. */
    review(token, data) { return this.#client.post(`/marketplace/guest/orders/${token}/reviews`, data); }
    createPaypalOrder(token) { return this.#client.post(`/marketplace/guest/orders/${token}/paypal/create`); }
    capturePaypalOrder(token) { return this.#client.post(`/marketplace/guest/orders/${token}/paypal/capture`); }
}
