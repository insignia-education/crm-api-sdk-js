/**
 * Messages to a whole segment. data: { name, channel: 'whatsapp' | 'telegram' | 'facebook' | 'instagram' | 'sms' |
 * 'email', account_id (email: the id of a verified sending domain), segment_id (none: everyone), content:
 * { template, header, body, buttons, header_media_url } on WhatsApp, { template_id, from_name, from_local, reply_to }
 * by email or { text } elsewhere, each with name_fallback, daily_limit }. A broadcast's status is draft, scheduled,
 * sending, paused, done or cancelled. By email, results also has sent, delivered, bounced, complained, clicked and
 * unsubscribed, and answered is null.
 */
export default class Broadcasts {
    #client;
    constructor(client) { this.#client = client; }

    /** A page, newest first, each with its counts. params: { page, per_page }. */
    list(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/broadcasts`, params); }
    /** With counts, reasons and results. */
    get(organizationId, broadcastId) { return this.#client.get(`/organizations/${organizationId}/broadcasts/${broadcastId}`); }
    create(organizationId, data)     { return this.#client.put(`/organizations/${organizationId}/broadcasts`, data); }
    edit(organizationId, broadcastId, data) { return this.#client.patch(`/organizations/${organizationId}/broadcasts/${broadcastId}`, data); }
    delete(organizationId, broadcastId)     { return this.#client.del(`/organizations/${organizationId}/broadcasts/${broadcastId}`); }
    /** How many would get it: { total, will_receive, excluded: { reason: count }, messages_left }. Writes nothing. */
    preview(organizationId, data)    { return this.#client.post(`/organizations/${organizationId}/broadcasts/preview`, data); }
    /** Sends it to one contact only. data: { customer_id }. */
    test(organizationId, broadcastId, data) { return this.#client.post(`/organizations/${organizationId}/broadcasts/${broadcastId}/test`, data); }
    /** Confirms it. data: { scheduled_at } to send later. */
    send(organizationId, broadcastId, data) { return this.#client.post(`/organizations/${organizationId}/broadcasts/${broadcastId}/send`, data); }
    pause(organizationId, broadcastId)  { return this.#client.post(`/organizations/${organizationId}/broadcasts/${broadcastId}/pause`); }
    resume(organizationId, broadcastId) { return this.#client.post(`/organizations/${organizationId}/broadcasts/${broadcastId}/resume`); }
    cancel(organizationId, broadcastId) { return this.#client.post(`/organizations/${organizationId}/broadcasts/${broadcastId}/cancel`); }
    /** A page of its contacts and what became of each. params: { status, page, per_page }. */
    recipients(organizationId, broadcastId, params) { return this.#client.get(`/organizations/${organizationId}/broadcasts/${broadcastId}/recipients`, params); }
}
