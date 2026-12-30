/** Zaarpa staff: review of drivers and their documents. */
export default class StaffDrivers {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { status, page }. */
    list(params) { return this.#client.get('/staff/drivers', params); }
    get(driverId) { return this.#client.get(`/staff/drivers/${driverId}`); }
    documentNumber(documentId) { return this.#client.get(`/staff/drivers/documents/${documentId}/number`); }
    /** A document's file path, for download(). */
    documentPath(documentId) { return `/staff/drivers/documents/${documentId}/file`; }
    approveDocument(documentId, data) { return this.#client.post(`/staff/drivers/documents/${documentId}/approve`, data); }
    rejectDocument(documentId, data) { return this.#client.post(`/staff/drivers/documents/${documentId}/reject`, data); }
    suspend(driverId, data) { return this.#client.post(`/staff/drivers/${driverId}/suspend`, data); }
    reinstate(driverId) { return this.#client.post(`/staff/drivers/${driverId}/reinstate`); }
}
