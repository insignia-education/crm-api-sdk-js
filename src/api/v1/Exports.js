/** CSV files of contacts and leads, made in the background and kept for a while. */
export default class Exports {
    #client;
    constructor(client) { this.#client = client; }

    /** A page: { id, type, filters, status: 'pending' | 'processing' | 'ready' | 'failed' | 'expired', rows, ... }. */
    list(organizationId, params)   { return this.#client.get(`/organizations/${organizationId}/exports`, params); }
    /** data: { type: 'contacts' | 'segment' | 'leads', segment_id, pipeline_id, status }. */
    create(organizationId, data)   { return this.#client.put(`/organizations/${organizationId}/exports`, data); }
    /** The CSV as a Blob. */
    download(organizationId, exportId) { return this.#client.download(`/organizations/${organizationId}/exports/${exportId}/download`); }
    /** Removes the file; the record stays. */
    delete(organizationId, exportId)   { return this.#client.del(`/organizations/${organizationId}/exports/${exportId}`); }
}
