/** An organization's quotes: what is offered, sending it, the money received and the payments to check. */
export default class Quotes {
    #client;
    constructor(client) { this.#client = client; }

    #base(organizationId) { return `/organizations/${organizationId}`; }
    #path(organizationId, quoteId, rest = '') { return `${this.#base(organizationId)}/quotes/${quoteId}${rest}`; }

    /** A page of quotes, newest first, without lines. params: { status, customer_id, lead_id, company_id, page, per_page }. */
    list(organizationId, params)          { return this.#client.get(`${this.#base(organizationId)}/quotes`, params); }
    /** The quote with its items and has_link. */
    get(organizationId, quoteId)          { return this.#client.get(this.#path(organizationId, quoteId)); }
    /** data: { currency_id, customer_id, lead_id, company_id, valid_until, notes, items: [{ listing_id, description, quantity, unit_price, discount_percent, tax_percent }] }. */
    create(organizationId, data)          { return this.#client.put(`${this.#base(organizationId)}/quotes`, data); }
    /** Sent items replace all of them. Changing a sent quote starts a new version. */
    edit(organizationId, quoteId, data)   { return this.#client.patch(this.#path(organizationId, quoteId), data); }
    delete(organizationId, quoteId)       { return this.#client.del(this.#path(organizationId, quoteId)); }

    /**
     * Freezes the version and makes a private link: { quote, token, url, delivery? }. With data.deliver
     * ({ channel: 'chat' | 'email' | a chat channel ('sms' among them), conversation_id, email, message, template, body, ... }) it is also sent.
     */
    send(organizationId, quoteId, data)   { return this.#client.post(this.#path(organizationId, quoteId, '/send'), data); }
    /** Every private link of the quote stops working. */
    revoke(organizationId, quoteId)       { return this.#client.post(this.#path(organizationId, quoteId, '/revoke')); }
    /** The PDF, as a Blob. params: { lang }. */
    pdf(organizationId, quoteId, params)  { return this.#client.download(this.#path(organizationId, quoteId, '/pdf'), { params }); }
    /** What was sent of the quote, its receipts and invoices, newest first. */
    deliveries(organizationId, quoteId)   { return this.#client.get(this.#path(organizationId, quoteId, '/deliveries')); }

    /** { send_receipts, send_invoices, organization_email_id }. */
    settings(organizationId)              { return this.#client.get(`${this.#base(organizationId)}/quote-settings`); }
    saveSettings(organizationId, data)    { return this.#client.patch(`${this.#base(organizationId)}/quote-settings`, data); }

    /** Payment receipts, which are not legal invoices: { total, received, remaining, receipts }. */
    receipts(organizationId, quoteId)             { return this.#client.get(this.#path(organizationId, quoteId, '/receipts')); }
    /** data: { amount, paid_on, payment_method_id, method, reference, notes }; without amount, what is left. */
    createReceipt(organizationId, quoteId, data)  { return this.#client.put(this.#path(organizationId, quoteId, '/receipts'), data); }
    cancelReceipt(organizationId, quoteId, receiptId) { return this.#client.post(this.#path(organizationId, quoteId, `/receipts/${receiptId}/cancel`)); }
    receiptPdf(organizationId, quoteId, receiptId, params) { return this.#client.download(this.#path(organizationId, quoteId, `/receipts/${receiptId}/pdf`), { params }); }

    /** A page of online payments of quotes. params: { status, quote_id, page, per_page }. */
    payments(organizationId, params)                { return this.#client.get(`${this.#base(organizationId)}/quote-payments`, params); }
    verifyPayment(organizationId, paymentId)        { return this.#client.post(`${this.#base(organizationId)}/quote-payments/${paymentId}/verify`); }
    /** data: { reason }. */
    rejectPayment(organizationId, paymentId, data)  { return this.#client.post(`${this.#base(organizationId)}/quote-payments/${paymentId}/reject`, data); }
}
