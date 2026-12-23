/** An organization's chats with its contacts. */
export default class Conversations {
    #client;
    constructor(client) { this.#client = client; }

    /** The chats of the signed-in member. params: { page, include_closed, include_unassigned, include_human_required, include_only_mine, date_from, date_to }. */
    mine(organizationId, params)  { return this.#client.get(`/organizations/${organizationId}/conversations/mine`, params); }
    /** One chat with its messages. */
    get(organizationId, conversationId, params) { return this.#client.get(`/organizations/${organizationId}/conversations/${conversationId}`, params); }
    /** Starts, or reuses, a chat with { customer_id, type, organization_element_id, customer_element_id, email }. */
    create(organizationId, data)  { return this.#client.put(`/organizations/${organizationId}/conversations`, data); }
    /** Reopens a closed chat. Resolves to the chat to carry on in. */
    reopen(organizationId, conversationId)       { return this.#client.post(`/organizations/${organizationId}/conversations/${conversationId}/duplicate`); }
    markAsRead(organizationId, conversationId)   { return this.#client.post(`/organizations/${organizationId}/conversations/${conversationId}/read`); }
    /** Gives the chat to { user_id }. */
    assign(organizationId, conversationId, data) { return this.#client.post(`/organizations/${organizationId}/conversations/${conversationId}/assign`, data); }

    /** data is an object, or a FormData when the message carries a recording or a file. */
    sendMessage(organizationId, conversationId, data) {
        const path = `/organizations/${organizationId}/conversations/${conversationId}/messages`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }

    /** Until when the contact can still be written to, as { window }. */
    messagingWindow(organizationId, conversationId) { return this.#client.get(`/organizations/${organizationId}/conversations/${conversationId}/messaging-window`); }

    reactToMessage(organizationId, conversationId, messageId, data) {
        return this.#client.post(`/organizations/${organizationId}/conversations/${conversationId}/messages/${messageId}/react`, data);
    }
}
