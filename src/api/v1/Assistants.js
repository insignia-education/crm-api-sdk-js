/** An organization's assistants, their knowledge files and the member's chats with them. */
export default class Assistants {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                    { return this.#client.get(`/organizations/${organizationId}/assistants`); }
    create(organizationId, data)            { return this.#client.put(`/organizations/${organizationId}/assistants`, data); }
    edit(organizationId, assistantId, data) { return this.#client.patch(`/organizations/${organizationId}/assistants/${assistantId}`, data); }
    toggle(organizationId, assistantId)     { return this.#client.post(`/organizations/${organizationId}/assistants/${assistantId}/toggle`); }
    delete(organizationId, assistantId)     { return this.#client.del(`/organizations/${organizationId}/assistants/${assistantId}`); }
    /** data: { prompt }. */
    generate(organizationId, assistantId, data) { return this.#client.post(`/organizations/${organizationId}/assistants/${assistantId}/generate`, data); }

    /** params: { provider }. */
    models(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/assistants/models`, params); }
    providers(organizationId)          { return this.#client.get(`/organizations/${organizationId}/assistants/providers`); }
    categories(organizationId)         { return this.#client.get(`/organizations/${organizationId}/assistants/categories`); }
    /** The organization and its connected accounts, each with its assistant. */
    assets(organizationId)             { return this.#client.get(`/organizations/${organizationId}/assistants/assets`); }
    assignments(organizationId, assistantId)          { return this.#client.get(`/organizations/${organizationId}/assistants/${assistantId}/assignments`); }
    /** data: { assets }. */
    setAssignments(organizationId, assistantId, data) { return this.#client.put(`/organizations/${organizationId}/assistants/${assistantId}/assignments`, data); }
    users(organizationId, assistantId)                { return this.#client.get(`/organizations/${organizationId}/assistants/${assistantId}/users`); }
    /** data: { user_ids }. */
    setUsers(organizationId, assistantId, data)       { return this.#client.put(`/organizations/${organizationId}/assistants/${assistantId}/users`, data); }

    files(organizationId, assistantId)                { return this.#client.get(`/organizations/${organizationId}/assistants/${assistantId}/files`); }
    /** data: { file_id }. */
    attachFile(organizationId, assistantId, data)     { return this.#client.put(`/organizations/${organizationId}/assistants/${assistantId}/files`, data); }
    detachFile(organizationId, assistantId, assistantFileId) { return this.#client.del(`/organizations/${organizationId}/assistants/${assistantId}/files/${assistantFileId}`); }

    /** params: { assistant_id }. */
    chats(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/assistants/chats`, params); }
    /** data: { assistant_id, title }. */
    createChat(organizationId, data)     { return this.#client.post(`/organizations/${organizationId}/assistants/chats`, data); }
    chatMessages(organizationId, chatId) { return this.#client.get(`/organizations/${organizationId}/assistants/chats/${chatId}/messages`); }
    /** data: { text }. */
    sendChatMessage(organizationId, chatId, data) { return this.#client.post(`/organizations/${organizationId}/assistants/chats/${chatId}/messages`, data); }
    deleteChat(organizationId, chatId)   { return this.#client.del(`/organizations/${organizationId}/assistants/chats/${chatId}`); }
}
