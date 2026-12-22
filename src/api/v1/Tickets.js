/**
 * Support tickets as members work with them. With can_manage_tickets all of them; other members those assigned to
 * them. To attach files, pass a FormData (fields as below, files as files[]).
 */
export default class Tickets {
    #client;
    constructor(client) { this.#client = client; }

    /** A page, last written first. params: { status, priority, user_id (0: without owner), search, page, per_page }. */
    list(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/tickets`, params); }
    /** The ticket with its messages, internal notes included. */
    get(organizationId, ticketId)        { return this.#client.get(`/organizations/${organizationId}/tickets/${ticketId}`); }
    /** data: { customer_id or conversation_id, subject, message, is_internal, priority, user_id, language }. */
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/tickets`, data); }
    /** data: { subject, status: 'open' | 'waiting' | 'solved', priority, user_id (null: nobody) }. */
    edit(organizationId, ticketId, data) { return this.#client.patch(`/organizations/${organizationId}/tickets/${ticketId}`, data); }
    delete(organizationId, ticketId)     { return this.#client.del(`/organizations/${organizationId}/tickets/${ticketId}`); }
    /** data: { message, is_internal, status }, or a FormData. */
    reply(organizationId, ticketId, data) {
        const path = `/organizations/${organizationId}/tickets/${ticketId}/messages`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    /** For download(). */
    filePath(organizationId, ticketId, fileId) { return `/organizations/${organizationId}/tickets/${ticketId}/files/${fileId}`; }

    /** { public_tickets }: whether visitors of the public page may open tickets. */
    settings(organizationId)             { return this.#client.get(`/organizations/${organizationId}/tickets/settings`); }
    saveSettings(organizationId, data)   { return this.#client.patch(`/organizations/${organizationId}/tickets/settings`, data); }
}
