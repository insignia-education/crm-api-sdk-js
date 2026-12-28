/** A partner's bill by its private link, as whoever pays it sees it. No session: the token is the only key. */
export default class PublicPartnerBills {
    #client;
    constructor(client) { this.#client = client; }

    #path(token, rest = '') { return `/public/partner-bills/${encodeURIComponent(token)}${rest}`; }

    /** { number, kind: 'owed'|'prepaid', status: 'open'|'paid'|'cancelled', month, amount, currency, items, partner, ... }. */
    get(token)                 { return this.#client.get(this.#path(token)); }
    /** The PDF, as a Blob. params: { lang }. */
    pdf(token, params)         { return this.#client.download(this.#path(token, '/pdf'), { params }); }
    /** Answers { url }: where PayPal takes the payment. It comes back to the bill's link. */
    pay(token)                 { return this.#client.post(this.#path(token, '/pay')); }
    /** Takes the money of an approved order. The bill, with payment: 'paid'|'open'|'processing'|'closed'. Safe to repeat. */
    confirm(token)             { return this.#client.post(this.#path(token, '/confirm')); }
}
