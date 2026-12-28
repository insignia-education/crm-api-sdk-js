/** Zubi staff: drivers' shifts and vehicle limits. */
export default class StaffPay {
    #client;
    constructor(client) { this.#client = client; }

    shifts(driverId) { return this.#client.get(`/staff/pay/drivers/${driverId}/shifts`); }
    editShift(shiftId, data) { return this.#client.patch(`/staff/pay/shifts/${shiftId}`, data); }
    /** How much each vehicle type carries, and the most its drivers may ask per km. */
    vehicleLimits() { return this.#client.get('/staff/vehicle-limits'); }
    /** data: { max_kg, length_cm, width_cm, height_cm, max_packages, max_per_km, currency_id }; null: no limit. */
    setVehicleLimits(type, data) { return this.#client.put(`/staff/vehicle-limits/${type}`, data); }
}
