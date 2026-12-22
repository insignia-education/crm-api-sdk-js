/** Zubi staff: driver pay, payouts, shifts and delivery fees. */
export default class StaffPay {
    #client;
    constructor(client) { this.#client = client; }

    rates() { return this.#client.get(`/staff/pay/rates`); }
    addRate(data) { return this.#client.post(`/staff/pay/rates`, data); }
    bands() { return this.#client.get(`/staff/pay/bands`); }
    setBands(data) { return this.#client.post(`/staff/pay/bands`, data); }
    /** params: { period_start, status }. */
    payouts(params) { return this.#client.get(`/staff/pay/payouts`, params); }
    generatePayouts(data) { return this.#client.post(`/staff/pay/payouts/generate`, data); }
    approvePayout(payoutId) { return this.#client.post(`/staff/pay/payouts/${payoutId}/approve`); }
    markPayoutPaid(payoutId, data) { return this.#client.post(`/staff/pay/payouts/${payoutId}/paid`, data); }
    shifts(driverId) { return this.#client.get(`/staff/pay/drivers/${driverId}/shifts`); }
    editShift(shiftId, data) { return this.#client.patch(`/staff/pay/shifts/${shiftId}`, data); }
    deliveryFees() { return this.#client.get('/staff/delivery-fees'); }
    addDeliveryFee(data) { return this.#client.post('/staff/delivery-fees', data); }
}
