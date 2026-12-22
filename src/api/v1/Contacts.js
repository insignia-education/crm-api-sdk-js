/** The customers an organization deals with. */
export default class Contacts {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { search, page, per_page }. */
    list(organizationId, params)          { return this.#client.get(`/organizations/${organizationId}/customers`, params); }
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
}
