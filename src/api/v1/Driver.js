/** The signed-in person's driver record, deliveries and pay. */
export default class Driver {
    #client;
    constructor(client) { this.#client = client; }

    get() { return this.#client.get(`/me/driver`); }
    start() { return this.#client.post(`/me/driver`); }
    addVehicle(data) { return this.#client.post(`/me/driver/vehicles`, data); }
    editVehicle(vehicleId, data) { return this.#client.patch(`/me/driver/vehicles/${vehicleId}`, data); }
    makeCurrentVehicle(vehicleId) { return this.#client.post(`/me/driver/vehicles/${vehicleId}/current`); }
    /** data: { price_per_km, minimum_price, currency_id }; price_per_km null: no deliveries with it. */
    setVehiclePrice(vehicleId, data) { return this.#client.put(`/me/driver/vehicles/${vehicleId}/price`, data); }
    uploadDocument(formData) { return this.#client.upload(`/me/driver/documents`, formData); }
    /** A document's file path, for download(). */
    documentPath(documentId) { return `/me/driver/documents/${documentId}/file`; }
    /** data: { radius_km }; null removes the zone. */
    setZone(addressId, data) { return this.#client.put(`/me/driver/zones/${addressId}`, data); }
    setOnline(data) { return this.#client.post(`/me/driver/online`, data); }
    ping() { return this.#client.post(`/me/driver/ping`); }
    pay() { return this.#client.get(`/me/driver/pay`); }
    /** data: { payment_details }: how businesses pay you. */
    setPaymentDetails(data) { return this.#client.put(`/me/driver/payment-details`, data); }
    /** The ways businesses can pay you: they decide which deliveries you are offered. */
    payoutMethods() { return this.#client.get(`/me/driver/payout-methods`); }
    /** data: { methods: [{ type, bank_id, country_id, network, details }] }; replaces them all. */
    setPayoutMethods(data) { return this.#client.put(`/me/driver/payout-methods`, data); }
    /** The path of the slip of a payment, for download(). */
    slipPath(payoutId) { return `/me/driver/payouts/${payoutId}/slip`; }
    /** Your stops in order: { stops, distance_km, not_on_map }. */
    route() { return this.#client.get(`/me/driver/route`); }
    /** Several at once, each with { id, ok, reason }. data: { delivery_ids }. */
    acceptDeliveries(data) { return this.#client.post(`/me/driver/deliveries/accept`, data); }
    pickUpDeliveries(data) { return this.#client.post(`/me/driver/deliveries/picked-up`, data); }
    /** data: { received }: whether a payment a business says it made arrived. */
    confirmPayment(deliveryId, data) { return this.#client.post(`/me/driver/deliveries/${deliveryId}/payment`, data); }
    availableDeliveries() { return this.#client.get(`/me/driver/deliveries/available`); }
    deliveries() { return this.#client.get(`/me/driver/deliveries`); }
    acceptDelivery(deliveryId) { return this.#client.post(`/me/driver/deliveries/${deliveryId}/accept`); }
    /** Says no to a delivery held for them. */
    declineDelivery(deliveryId) { return this.#client.post(`/me/driver/deliveries/${deliveryId}/decline`); }
    releaseDelivery(deliveryId, data) { return this.#client.post(`/me/driver/deliveries/${deliveryId}/release`, data); }
    /** step: picked-up or nearby; data: { lat, lng }. */
    deliveryStep(deliveryId, step, data) { return this.#client.post(`/me/driver/deliveries/${deliveryId}/${step}`, data); }
    failDelivery(deliveryId, data) { return this.#client.post(`/me/driver/deliveries/${deliveryId}/failed`, data); }
    /** data: { code }, or a FormData with a photo. */
    completeDelivery(deliveryId, data) {
        const path = `/me/driver/deliveries/${deliveryId}/delivered`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    /** data: { lat, lng, for_offers }. */
    sendLocation(data) { return this.#client.post(`/me/driver/location`, data); }
    forgetLocation() { return this.#client.del(`/me/driver/location`); }
}
