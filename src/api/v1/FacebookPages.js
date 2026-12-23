/** The Facebook Pages an organization has connected. */
export default class FacebookPages {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/facebook`, params); }
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/facebook`, data); }
    edit(organizationId, pageId, data)   { return this.#client.patch(`/organizations/${organizationId}/facebook/${pageId}`, data); }
    delete(organizationId, pageId, data) { return this.#client.del(`/organizations/${organizationId}/facebook/${pageId}`, data); }
    /** Connects with the answer of Meta's sign-in. */
    connect(organizationId, data)        { return this.#client.post(`/organizations/${organizationId}/facebook/connect`, data); }
    permissions(organizationId)          { return this.#client.get(`/organizations/${organizationId}/facebook/permissions`); }
}
