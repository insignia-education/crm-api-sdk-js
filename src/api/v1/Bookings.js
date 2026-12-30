/**
 * Booking as members work with it. With can_manage_bookings everyone's hours, the booking types and all bookings;
 * other members their own hours and the bookings they attend.
 */
export default class Bookings {
    #client;
    constructor(client) { this.#client = client; }

    /** { user_id, name, time_zone, effective_time_zone, has_hours } of each member one may edit. */
    members(organizationId)        { return this.#client.get(`/organizations/${organizationId}/booking/members`); }
    /** With hours ({ weekday (1 Monday), start, end }) and time_off ({ id, from, to, reason }), slug (the end of
     * their meeting link) and calendar (whether their Google Calendar is connected). */
    member(organizationId, userId) { return this.#client.get(`/organizations/${organizationId}/booking/members/${userId}`); }
    /** data: { time_zone (null: the organization's), hours, slug }. Hours, when sent, replace all of them. */
    editMember(organizationId, userId, data) { return this.#client.patch(`/organizations/${organizationId}/booking/members/${userId}`, data); }
    /** data: { from, to, reason }. Dates alone are whole days, the last included. */
    addTimeOff(organizationId, userId, data) { return this.#client.put(`/organizations/${organizationId}/booking/members/${userId}/time-off`, data); }
    deleteTimeOff(organizationId, userId, timeOffId) {
        return this.#client.del(`/organizations/${organizationId}/booking/members/${userId}/time-off/${timeOffId}`);
    }

    types(organizationId)        { return this.#client.get(`/organizations/${organizationId}/booking/types`); }
    type(organizationId, typeId) { return this.#client.get(`/organizations/${organizationId}/booking/types/${typeId}`); }
    /**
     * data: { name, duration, description, slug, buffer_before, buffer_after, minimum_notice, days_ahead, slot_step,
     * place: 'address' | 'online', organization_address_id, location (an address written by hand), meeting_link,
     * creates_lead, enabled, user_ids, choose_member (the visitor chooses who attends) }. Times in minutes.
     * With personal: true it is made as one's own, on one's meeting link.
     */
    createType(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/booking/types`, data); }
    editType(organizationId, typeId, data)   { return this.#client.patch(`/organizations/${organizationId}/booking/types/${typeId}`, data); }
    deleteType(organizationId, typeId)       { return this.#client.del(`/organizations/${organizationId}/booking/types/${typeId}`); }

    /** The free times to book a customer in: { time_zone, duration, slots }. params: { from, to, time_zone, user_id }, 31 days at most. */
    slots(organizationId, typeId, params) { return this.#client.get(`/organizations/${organizationId}/booking/types/${typeId}/slots`, params); }
    /** Books for a customer. data: { booking_type_id, customer_id, starts_at, user_id, time_zone, language }. 409 when the time is taken. */
    book(organizationId, data)       { return this.#client.put(`/organizations/${organizationId}/booking/bookings`, data); }

    /** A page, by start. params: { status, user_id, customer_id, from, to, page, per_page }. */
    list(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/booking/bookings`, params); }
    get(organizationId, bookingId)   { return this.#client.get(`/organizations/${organizationId}/booking/bookings/${bookingId}`); }
    /** data: { status: 'confirmed' | 'completed' | 'no_show' }, once it has started. */
    edit(organizationId, bookingId, data) { return this.#client.patch(`/organizations/${organizationId}/booking/bookings/${bookingId}`, data); }
    /** data: { reason }. */
    cancel(organizationId, bookingId, data) { return this.#client.post(`/organizations/${organizationId}/booking/bookings/${bookingId}/cancel`, data); }
}
