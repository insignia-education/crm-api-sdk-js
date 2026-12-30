/** The customers an organization deals with. */
export default class Contacts {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { search, page, per_page, segment_id or rules }; rules are those of a segment (see Segments). */
    list(organizationId, params) {
        // An object cannot go in a query string: the API reads the rules as JSON.
        const query = params?.rules && typeof params.rules !== 'string' ? { ...params, rules: JSON.stringify(params.rules) } : params;
        return this.#client.get(`/organizations/${organizationId}/customers`, query);
    }
    /**
     * Adds a contact by hand. data: { name, email, phone }. One already known by that email or phone is given as it is,
     * with created: false.
     */
    create(organizationId, data)          { return this.#client.put(`/organizations/${organizationId}/customers`, data); }
    /** The contact with every way of reaching them. */
    full(organizationId, customerId)      { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/full`); }
    /** The organization's extra fields with this contact's answers. */
    extraFields(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/extra-fields`); }
    /** params: { page, per_page }. */
    conversations(organizationId, customerId, params) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/conversations`, params); }
    /** Sets the { name } the organization knows the contact by. */
    edit(organizationId, customerId, data)     { return this.#client.patch(`/organizations/${organizationId}/customers/${customerId}`, data); }
    delete(organizationId, customerId)         { return this.#client.del(`/organizations/${organizationId}/customers/${customerId}`); }
    invite(organizationId, customerId, data)   { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/invite`, data); }
    /** Starts verifying { email } for the contact. */
    addEmail(organizationId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/email/add`, data); }
    /** Confirms that email with { code }. */
    confirmEmail(organizationId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/email/confirm`, data); }
    tags(organizationId, customerId)           { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/tags`); }
    addTag(organizationId, customerId, data)   { return this.#client.put(`/organizations/${organizationId}/customers/${customerId}/tags`, data); }
    removeTag(organizationId, customerId, tagId) { return this.#client.del(`/organizations/${organizationId}/customers/${customerId}/tags/${tagId}`); }

    /** Undoes the latest connection of the organization's chats to or from the contact. Resolves to { customer_id }. */
    undoConnect(organizationId, customerId) { return this.#client.post(`/organizations/${organizationId}/customers/${customerId}/connect/undo`); }

    /** A page of phones and emails that contacts share: { type, value, customers }. params: { page, per_page }. */
    duplicates(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/customers/duplicates`, params); }
    /** data: { from_customer_id, into_customer_id }; the first is folded into the second. */
    merge(organizationId, data)            { return this.#client.post(`/organizations/${organizationId}/customers/merge`, data); }
    /** The merges that can still be undone. */
    merges(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/customers/merges`); }
    undoMerge(organizationId, mergeId)     { return this.#client.post(`/organizations/${organizationId}/customers/merges/${mergeId}/undo`); }
    /** The contact's history, newest first: { data, next_cursor }. params: { cursor, per_page }. */
    timeline(organizationId, customerId, params) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/timeline`, params); }
}
