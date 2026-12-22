/** The signed-in person's tickets, at every organization. To attach files, pass a FormData (files as files[]). */
export default class MyTickets {
    #client;
    constructor(client) { this.#client = client; }

    /** A page of { id, number, subject, status, organization, ... }. params: { page, per_page }. */
    list(params)    { return this.#client.get('/me/tickets', params); }
    get(ticketId)   { return this.#client.get(`/me/tickets/${ticketId}`); }
    /** data: { organization (username), subject, message, language }, or a FormData. */
    create(data) {
        return data instanceof FormData ? this.#client.upload('/me/tickets', data) : this.#client.post('/me/tickets', data);
    }
    /** data: { message }, or a FormData. Resolves to { ticket, followup }: followup when it started a new ticket. */
    reply(ticketId, data) {
        const path = `/me/tickets/${ticketId}/messages`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    /** For download(). */
    filePath(ticketId, fileId) { return `/me/tickets/${ticketId}/files/${fileId}`; }
}
