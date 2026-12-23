/** Chat history brought from another CRM. Read only. */
export default class ImportedConversations {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest = '') { return `/organizations/${organizationId}/imported-conversations${rest}`; }

    /** A page, latest first. params: { customer_id, lead_id, page, per_page }. */
    list(organizationId, params)                     { return this.#client.get(this.#path(organizationId), params); }
    /** { conversation, messages: a page where page 1 has the latest }. params: { page, per_page }. */
    messages(organizationId, conversationId, params) { return this.#client.get(this.#path(organizationId, `/${conversationId}/messages`), params); }
}
