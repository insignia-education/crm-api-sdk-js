/** Addresses of organizations where packages wait between two drivers: an organization's own, and the ones it sends through. */
export default class StorageCenters {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId) { return this.#client.get(`/organizations/${organizationId}/storage-centers`); }
    /** data: { organization_address_id, note, payment_details }. Staff approve it. */
    apply(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/storage-centers`, data); }
    edit(organizationId, centerId, data) { return this.#client.patch(`/organizations/${organizationId}/storage-centers/${centerId}`, data); }
    close(organizationId, centerId) { return this.#client.post(`/organizations/${organizationId}/storage-centers/${centerId}/close`); }
    /** { coming, here }. */
    packages(organizationId, centerId) { return this.#client.get(`/organizations/${organizationId}/storage-centers/${centerId}/packages`); }
    /** data: { delivery_ids }. */
    receive(organizationId, centerId, data) { return this.#client.post(`/organizations/${organizationId}/storage-centers/${centerId}/receive`, data); }
    /** A cancelled package went back to its business. */
    returned(organizationId, centerId, deliveryId) { return this.#client.post(`/organizations/${organizationId}/storage-centers/${centerId}/packages/${deliveryId}/returned`); }
    income(organizationId, centerId, params) { return this.#client.get(`/organizations/${organizationId}/storage-centers/${centerId}/income`, params); }
    /** data: { received }: whether a payment a business says it made arrived. */
    confirmPayment(organizationId, centerId, stayId, data) { return this.#client.post(`/organizations/${organizationId}/storage-centers/${centerId}/income/${stayId}`, data); }
    payoutMethods(organizationId, centerId) { return this.#client.get(`/organizations/${organizationId}/storage-centers/${centerId}/payout-methods`); }
    /** data: { methods: [{ type, bank_id, country_id, network, details }] }; replaces them all. */
    setPayoutMethods(organizationId, centerId, data) { return this.#client.put(`/organizations/${organizationId}/storage-centers/${centerId}/payout-methods`, data); }
    /** The path of the slip of a payment it received, for download(). */
    slipPath(organizationId, centerId, payoutId) { return `/organizations/${organizationId}/storage-centers/${centerId}/payouts/${payoutId}/slip`; }

    /** The ones the organization can send packages through. */
    available(organizationId) { return this.#client.get(`/organizations/${organizationId}/storage-centers/available`); }
    /** What it owes them. params: { paid: 1 } for what it already paid. */
    toPay(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/storage-centers/to-pay`, params); }
    /** A FormData with stay_ids[] of one center, reference and slip. */
    markPaid(organizationId, formData) { return this.#client.upload(`/organizations/${organizationId}/storage-centers/paid`, formData); }
}
