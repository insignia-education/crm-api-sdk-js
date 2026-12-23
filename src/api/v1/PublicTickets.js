/**
 * Tickets without an account. The ticket's private link token is the only key to it. To attach files, pass a
 * FormData (files as files[]).
 */
export default class PublicTickets {
    #client;
    constructor(client) { this.#client = client; }

    /** data: { token (from publicContact.confirm), subject, message }. Resolves to { ticket, link_token, url }. */
    open(username, data) {
        const path = `/public/${encodeURIComponent(username)}/tickets`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    get(linkToken) { return this.#client.get(`/public/tickets/${encodeURIComponent(linkToken)}`); }
    /**
     * data: { message }. Resolves to { ticket, followup }; when followup, ticket is a new one and link_token and url
     * lead to it.
     */
    reply(linkToken, data) {
        const path = `/public/tickets/${encodeURIComponent(linkToken)}/messages`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    /** For download(). */
    filePath(linkToken, fileId) { return `/public/tickets/${encodeURIComponent(linkToken)}/files/${fileId}`; }
}
