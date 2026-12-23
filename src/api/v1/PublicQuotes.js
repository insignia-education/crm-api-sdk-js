/** A quote by its private link, as the customer sees, answers and pays it. No session: the token is the only key. */
export default class PublicQuotes {
    #client;
    constructor(client) { this.#client = client; }

    #path(token, rest = '') { return `/public/quotes/${encodeURIComponent(token)}${rest}`; }

    /** { superseded, status, items, totals, accepted, payment_methods, payment, ... }. */
    get(token)                 { return this.#client.get(this.#path(token)); }
    /** The PDF, as a Blob. params: { lang }. */
    pdf(token, params)         { return this.#client.download(this.#path(token, '/pdf'), { params }); }
    /** data: { name }. */
    accept(token, data)        { return this.#client.post(this.#path(token, '/accept'), data); }
    /** data: { reason }. */
    reject(token, data)        { return this.#client.post(this.#path(token, '/reject'), data); }
    /** data: { payment_method_id, amount }; without amount, what is left. PayPal also answers { paypal: { order_id, client_id, ... } }. */
    startPayment(token, data)  { return this.#client.post(this.#path(token, '/payments'), data); }
    /** Takes the money of an approved PayPal order. Safe to repeat. */
    capturePayment(token, paymentId) { return this.#client.post(this.#path(token, `/payments/${paymentId}/capture`)); }
    /** A FormData with reference and/or file: what shows that the payment was made. */
    paymentProof(token, paymentId, formData) { return this.#client.upload(this.#path(token, `/payments/${paymentId}/proof`), formData); }
}
