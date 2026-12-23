/** Prices, the payment provider in use, coupons and currencies. */
export default class Pricing {
    #client;
    constructor(client) { this.#client = client; }

    get() { return this.#client.get('/pricing'); }
    provider() { return this.#client.get('/pricing/provider'); }
    /** params: { cod }. */
    checkCoupon(params) { return this.#client.get('/coupons/check', params); }
    currencyValues() { return this.#client.get('/currencies/values'); }
}
