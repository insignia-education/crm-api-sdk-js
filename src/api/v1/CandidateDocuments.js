/** A candidate's CVs and cover letters. */
export default class CandidateDocuments {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { customer_document_type_id }. */
    list(params) { return this.#client.get('/me/documents', params); }
    upload(formData) { return this.#client.upload('/me/documents', formData); }
    delete(documentId) { return this.#client.del(`/me/documents/${documentId}`); }
}
