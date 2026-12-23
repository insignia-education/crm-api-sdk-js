/**
 * A contact's copy of their data, or its deletion, done in the background. A request: { id, customer_id,
 * type: 'export' | 'delete', status: 'queued' | 'running' | 'done' | 'failed' | 'expired', error, error_code, requested_by,
 * created_at, finished_at, expires_at, downloaded_at, report }. Exports need can_export_data, deletions
 * can_erase_data.
 */
export default class PrivacyRequests {
    #client;
    constructor(client) { this.#client = client; }

    /** A page, newest first. params: { customer_id, page, per_page }. */
    list(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/privacy-requests`, params); }
    get(organizationId, requestId)      { return this.#client.get(`/organizations/${organizationId}/privacy-requests/${requestId}`); }
    /**
     * What a deletion would do; changes nothing. { own_record, erased: { table: count }, areas: { area: count },
     * retained: [{ table, reason, count, message }], providers: [{ provider, count, references, message }],
     * not_covered: [{ code, message }], blockers: ['open_orders' | 'open_deliveries'], confirm }.
     */
    preview(organizationId, customerId) { return this.#client.get(`/organizations/${organizationId}/customers/${customerId}/privacy-requests/preview`); }
    /** data: { type: 'export' | 'delete', confirm }. A deletion needs confirm: 'DELETE' and cannot be undone. */
    create(organizationId, customerId, data) { return this.#client.put(`/organizations/${organizationId}/customers/${customerId}/privacy-requests`, data); }
    /** The zip of a done export, as a Blob. */
    download(organizationId, requestId) { return this.#client.download(`/organizations/${organizationId}/privacy-requests/${requestId}/download`); }
}
