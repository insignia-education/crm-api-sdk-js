/** An organization's stickers. */
export default class Stickers {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                    { return this.#client.get(`/organizations/${organizationId}/stickers`); }
    create(organizationId, data)            { return this.#client.put(`/organizations/${organizationId}/stickers`, data); }
    createFromMessage(organizationId, messageId, data) { return this.#client.post(`/organizations/${organizationId}/stickers/from-message/${messageId}`, data); }
    delete(organizationId, stickerId)       { return this.#client.del(`/organizations/${organizationId}/stickers/${stickerId}`); }
    send(organizationId, conversationId, stickerId) { return this.#client.post(`/organizations/${organizationId}/conversations/${conversationId}/stickers/${stickerId}`); }
}
