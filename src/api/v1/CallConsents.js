/** That a contact agreed to be called, how and when. */
export default class CallConsents {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/call-consents${rest}`; }

    /** Newest first, withdrawn ones included. */
    list(organizationId, customerId)     { return this.#client.get(this.#path(organizationId), { customer_id: customerId }); }
    /** data: { customer_id, source, given_on }. */
    create(organizationId, data)         { return this.#client.put(this.#path(organizationId), data); }
    withdraw(organizationId, consentId)  { return this.#client.del(this.#path(organizationId, `/${consentId}`)); }
}
