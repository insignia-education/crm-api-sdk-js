/**
 * Who agreed to get campaigns by email. A consent: { id, customer: { id, name }, email, source, given_on,
 * created_by, withdrawn_at }. source: 'web_form', 'in_person', 'written', 'chat', 'phone', 'purchase', 'other', or 'self' when the person chose it from their own account.
 */
export default class EmailConsents {
    #client;
    constructor(client) { this.#client = client; }

    /** A page, newest first, withdrawn ones included. params: { customer_id, page, per_page }. */
    list(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/email-consents`, params); }
    /**
     * data: { customer_id or customer_ids, source, given_on (Y-m-d), email (only with one contact) }.
     * Resolves to { recorded: [consent], skipped: [{ customer_id, reason: 'not_found' | 'no_address' | 'set_by_person' }] }.
     */
    record(organizationId, data)        { return this.#client.put(`/organizations/${organizationId}/email-consents`, data); }
    withdraw(organizationId, consentId) { return this.#client.del(`/organizations/${organizationId}/email-consents/${consentId}`); }
}
