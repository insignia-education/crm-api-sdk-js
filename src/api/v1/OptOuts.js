/**
 * Contacts that nothing automated writes to. channel: 'all', 'whatsapp', 'instagram', 'facebook', 'telegram' or 'email';
 * reason: 'asked', 'staff', 'complaint', or 'whatsapp' when WhatsApp itself said so.
 */
export default class OptOuts {
    #client;
    constructor(client) { this.#client = client; }

    /** A page, newest first. params: { customer_id, page, per_page }. */
    list(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/optouts`, params); }
    /** data: { customer_id, channel, reason }; reason is 'asked', 'staff' or 'complaint'. */
    create(organizationId, data)     { return this.#client.put(`/organizations/${organizationId}/optouts`, data); }
    delete(organizationId, optOutId) { return this.#client.del(`/organizations/${organizationId}/optouts/${optOutId}`); }
    /** A page of the contacts tagged "no-contactar" who are not opted out yet: { customer_id, name }. params: { page }. */
    tagged(organizationId, params)   { return this.#client.get(`/organizations/${organizationId}/optouts/tagged`, params); }
    /** data: { customer_ids }. Resolves to { converted }. */
    convertTagged(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/optouts/tagged`, data); }
}
