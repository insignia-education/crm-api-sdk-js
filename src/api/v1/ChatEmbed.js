/** The team's chats inside the organization's other sites. */
export default class ChatEmbed {
    #client;
    constructor(client) { this.#client = client; }

    /** { enabled, sites, script_url, snippet }. */
    get(organizationId)           { return this.#client.get(`/organizations/${organizationId}/chat-embed`); }
    /** data: { enabled }. */
    edit(organizationId, data)    { return this.#client.patch(`/organizations/${organizationId}/chat-embed`, data); }
    /** For the signed-in member: { token, expires_in }, a session that reaches only the organization's chats. */
    session(organizationId, site) { return this.#client.post(`/organizations/${organizationId}/chat-embed/session`, { site }); }
    /** { allowed }: whether the page at this origin may show them. No session. */
    check(organizationId, site)   { return this.#client.get(`/public/chat-embed/${organizationId}`, { site }); }
}
