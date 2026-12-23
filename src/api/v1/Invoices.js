/** Fiscal invoices of accepted quotes, through the provider an organization sets up, and the fiscal data they need. */
export default class Invoices {
    #client;
    constructor(client) { this.#client = client; }

    #base(organizationId) { return `/organizations/${organizationId}`; }
    #path(organizationId, invoiceId, rest) { return `${this.#base(organizationId)}/invoices/${invoiceId}${rest}`; }

    /** [{ code, name, countries, settings: [{ key, label, secret, required }] }]; 'none' issues nothing. */
    providers(organizationId)        { return this.#client.get(`${this.#base(organizationId)}/invoicing/providers`); }
    /** Secrets are never returned: settings has `<key>_configured` for them. */
    settings(organizationId)         { return this.#client.get(`${this.#base(organizationId)}/invoicing`); }
    /** data: { provider, test_mode, auto_issue, fiscal_name, fiscal_tax_id, fiscal_address, settings }. A blank secret keeps the saved one. */
    saveSettings(organizationId, data) { return this.#client.patch(`${this.#base(organizationId)}/invoicing`, data); }
    /** Asks the provider whether the saved credentials work: { ok, problems }. */
    check(organizationId)            { return this.#client.post(`${this.#base(organizationId)}/invoicing/check`); }

    /** params: { customer_id } or { company_id }. */
    fiscalData(organizationId, params)     { return this.#client.get(`${this.#base(organizationId)}/fiscal-data`, params); }
    /** data: { customer_id or company_id, name, tax_id, address }. */
    saveFiscalData(organizationId, data)   { return this.#client.put(`${this.#base(organizationId)}/fiscal-data`, data); }

    /** { provider, invoices, missing } of a quote. */
    byQuote(organizationId, quoteId)       { return this.#client.get(`${this.#base(organizationId)}/quotes/${quoteId}/invoices`); }
    /** Queues the invoice of an accepted quote. */
    issue(organizationId, quoteId)         { return this.#client.put(`${this.#base(organizationId)}/quotes/${quoteId}/invoices`); }

    /** A page of documents. params: { status, type: 'invoice' | 'credit', page, per_page }. */
    list(organizationId, params)           { return this.#client.get(`${this.#base(organizationId)}/invoices`, params); }
    /** The provider's PDF, as a Blob. */
    pdf(organizationId, invoiceId)         { return this.#client.download(this.#path(organizationId, invoiceId, '/pdf')); }
    /** data: { reason, lines: [{ index, quantity }] }; without lines, all that is left. */
    creditNote(organizationId, invoiceId, data) { return this.#client.post(this.#path(organizationId, invoiceId, '/credit-note'), data); }
    /** data: { reason }. */
    void(organizationId, invoiceId, data)  { return this.#client.post(this.#path(organizationId, invoiceId, '/void'), data); }
    /** Queues a refused invoice again, or asks about one with no known outcome. */
    retry(organizationId, invoiceId)       { return this.#client.post(this.#path(organizationId, invoiceId, '/retry')); }
}
