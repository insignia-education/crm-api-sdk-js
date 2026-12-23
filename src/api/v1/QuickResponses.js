/** Saved replies for chats. */
export default class QuickResponses {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { only_organization: 1 } leaves out the personal ones. */
    list(organizationId, params)             { return this.#client.get(`/organizations/${organizationId}/quick-responses`, params); }
    create(organizationId, data)             { return this.#client.put(`/organizations/${organizationId}/quick-responses`, data); }
    edit(organizationId, responseId, data)   { return this.#client.patch(`/organizations/${organizationId}/quick-responses/${responseId}`, data); }
    delete(organizationId, responseId)       { return this.#client.del(`/organizations/${organizationId}/quick-responses/${responseId}`); }
}
