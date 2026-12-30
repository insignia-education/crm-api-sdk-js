/** Reviews of businesses and products, for Zaarpa's employees. */
export default class StaffReviews {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { hidden: 1 for the hidden ones, search, page }. */
    list(params) { return this.#client.get(`/staff/reviews`, params); }
    /** Takes a review out of the public pages and the average, or with false puts it back. */
    hide(reviewId, hidden = true) { return this.#client.patch(`/staff/reviews/${reviewId}`, { hidden }); }
}
