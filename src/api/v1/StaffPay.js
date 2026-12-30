/** Zaarpa staff: drivers' shifts and vehicle limits. */
export default class StaffPay {
    #client;
    constructor(client) { this.#client = client; }

    shifts(driverId) { return this.#client.get(`/staff/pay/drivers/${driverId}/shifts`); }
    editShift(shiftId, data) { return this.#client.patch(`/staff/pay/shifts/${shiftId}`, data); }
    /** How much each vehicle type carries and what it pays, the same for every driver. */
    vehicleLimits() { return this.#client.get('/staff/vehicle-limits'); }
    /** data: { max_kg, length_cm, width_cm, height_cm, max_packages, min_pay, price_per_km, currency_id }; null: no limit, or no price. Only admins. */
    setVehicleLimits(type, data) { return this.#client.put(`/staff/vehicle-limits/${type}`, data); }
    /** The rest of the price logic: rating rules, how full a shared vehicle counts as, the price of storage. */
    pricing() { return this.#client.get('/staff/vehicle-limits/pricing'); }
    /** Every rule, as pricing() returns them. Only admins. */
    setPricing(data) { return this.#client.put('/staff/vehicle-limits/pricing', data); }
}
