/** Offers made to the signed-in person. */
export default class JobOffers {
    #client;
    constructor(client) { this.#client = client; }

    /** answer: accept or decline; data: { comment }. */
    respond(offerId, answer, data) { return this.#client.post(`/me/offers/${offerId}/${answer}`, data); }
    document(offerId, documentId) { return this.#client.get(`/me/offers/${offerId}/documents/${documentId}`); }
    /** The PDF's full address, for a link. */
    documentPdfUrl(offerId, documentId) { return this.#client.url(`/me/offers/${offerId}/documents/${documentId}/pdf`); }
}
