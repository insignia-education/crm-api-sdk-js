/** Storage centers, reviewed by employees. */
export default class StaffStorageCenters {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { status, page }; without status, the ones waiting. */
    list(params) { return this.#client.get(`/staff/storage-centers`, params); }
    /** data: { price, currency_id }, only for admins: its own price, or null for the one of all. */
    approve(centerId, data) { return this.#client.post(`/staff/storage-centers/${centerId}/approve`, data); }
    /** data: { reason }. */
    reject(centerId, data) { return this.#client.post(`/staff/storage-centers/${centerId}/reject`, data); }
    suspend(centerId, data) { return this.#client.post(`/staff/storage-centers/${centerId}/suspend`, data); }
}
