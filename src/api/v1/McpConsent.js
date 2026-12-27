/** The person's consent for an MCP client to connect to their account. */
export default class McpConsent {
    #client;
    constructor(client) { this.#client = client; }

    /** Which app is asking. params: the OAuth request it sent the person with. */
    request(params) { return this.#client.get('/mcp/oauth/request', params); }
    /** data: the same OAuth request with { approve, allow_posting, allow_messaging, allow_settings }. Resolves with { redirect_url }. */
    answer(data)    { return this.#client.post('/mcp/oauth/answer', data); }
}
