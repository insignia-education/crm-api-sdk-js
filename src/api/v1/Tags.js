/** An organization's contact tags. */
export default class Tags {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                { return this.#client.get(`/organizations/${organizationId}/tags`); }
    create(organizationId, data)        { return this.#client.put(`/organizations/${organizationId}/tags`, data); }
    edit(organizationId, tagId, data)   { return this.#client.patch(`/organizations/${organizationId}/tags/${tagId}`, data); }
    delete(organizationId, tagId)       { return this.#client.del(`/organizations/${organizationId}/tags/${tagId}`); }
    /** Puts the tag on a contact or takes it off: { enabled }. */
    toggle(organizationId, tagId, customerId, data) { return this.#client.post(`/organizations/${organizationId}/tags/${tagId}/customers/${customerId}`, data); }
}
