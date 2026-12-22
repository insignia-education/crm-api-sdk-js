/**
 * Accounts of another CRM that an organization imports from, and the runs that copy them. An account's token is only
 * ever sent: no answer includes it.
 */
export default class ImportSources {
    #client;
    constructor(client) { this.#client = client; }

    /** [{ id, type, account, account_info, has_token, status: 'new' | 'connected' | 'active' | 'cutover', cutover_at }] */
    list(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/import-sources`); }
    /** data: { type: 'kommo', account, token }. */
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/import-sources`, data); }
    /** data: { token } to replace it, { updates: boolean } to stop or restart the hourly updates. */
    edit(organizationId, sourceId, data) { return this.#client.patch(`/organizations/${organizationId}/import-sources/${sourceId}`, data); }
    /** A CSV file as a source: formData with `file`. Resolves to the source with sample rows and suggested columns. */
    upload(organizationId, formData)     { return this.#client.upload(`/organizations/${organizationId}/import-sources/csv`, formData); }
    /** data: { columns: { name, first_name, last_name, phone, email, position, company, tags, fields } }. Starts reading the file. */
    columns(organizationId, sourceId, data) { return this.#client.put(`/organizations/${organizationId}/import-sources/${sourceId}/columns`, data); }
    /** Forgets the token and removes the source. What was imported stays. */
    delete(organizationId, sourceId)     { return this.#client.del(`/organizations/${organizationId}/import-sources/${sourceId}`); }
    /** { ok, error, account, can_list_users }. */
    test(organizationId, sourceId)       { return this.#client.post(`/organizations/${organizationId}/import-sources/${sourceId}/test`); }
    cutover(organizationId, sourceId)    { return this.#client.post(`/organizations/${organizationId}/import-sources/${sourceId}/cutover`); }
    /** Imported leads by pipeline and month: [{ pipeline, month, leads, amount, won, won_amount, lost }]. */
    totals(organizationId, sourceId)     { return this.#client.get(`/organizations/${organizationId}/import-sources/${sourceId}/totals`); }

    /** The source's runs, newest first. */
    runs(organizationId, sourceId)       { return this.#client.get(`/organizations/${organizationId}/import-sources/${sourceId}/runs`); }
    run(organizationId, sourceId, runId) { return this.#client.get(`/organizations/${organizationId}/import-sources/${sourceId}/runs/${runId}`); }
    /** data: { mode: 'fetch' | 'dry_run' | 'load' | 'update' | 'compare' | 'discard' }. */
    start(organizationId, sourceId, data) { return this.#client.put(`/organizations/${organizationId}/import-sources/${sourceId}/runs`, data); }
    pause(organizationId, sourceId, runId)  { return this.#client.post(`/organizations/${organizationId}/import-sources/${sourceId}/runs/${runId}/pause`); }
    resume(organizationId, sourceId, runId) { return this.#client.post(`/organizations/${organizationId}/import-sources/${sourceId}/runs/${runId}/resume`); }
    cancel(organizationId, sourceId, runId) { return this.#client.post(`/organizations/${organizationId}/import-sources/${sourceId}/runs/${runId}/cancel`); }
    /** A page of what a run could not do, or did another way. params: { page }. */
    issues(organizationId, sourceId, runId, params) { return this.#client.get(`/organizations/${organizationId}/import-sources/${sourceId}/runs/${runId}/issues`, params); }
    /** The run's totals and issues as a CSV Blob. */
    report(organizationId, sourceId, runId) { return this.#client.download(`/organizations/${organizationId}/import-sources/${sourceId}/runs/${runId}/report`); }

    /** What goes where: currency, users, pipelines, fields and what each can be matched with. */
    mapping(organizationId, sourceId)          { return this.#client.get(`/organizations/${organizationId}/import-sources/${sourceId}/mapping`); }
    /** data: { users, pipelines, stages, fields, currency_id }; only what is sent changes. */
    setMapping(organizationId, sourceId, data) { return this.#client.patch(`/organizations/${organizationId}/import-sources/${sourceId}/mapping`, data); }

    /**
     * Whether a record was imported: { imported, source_type, account, external_id, link, overwritten }.
     * type: 'contact' | 'lead' | 'company' | 'task' | 'note'.
     */
    origin(organizationId, type, recordId) { return this.#client.get(`/organizations/${organizationId}/imported/${type}/${recordId}`); }
}
