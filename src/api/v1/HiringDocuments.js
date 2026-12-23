/** An organization's templates for the documents sent with an offer. */
export default class HiringDocuments {
    #client;
    constructor(client) { this.#client = client; }

    types() { return this.#client.get('/hiring-document-types'); }
    /** The {{variables}} a template can use. */
    variables() { return this.#client.get('/hiring-document-variables'); }
    list(organizationId) { return this.#client.get(`/organizations/${organizationId}/hiring-documents`); }
    create(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/hiring-documents`, data); }
    edit(organizationId, documentId, data) { return this.#client.patch(`/organizations/${organizationId}/hiring-documents/${documentId}`, data); }
    delete(organizationId, documentId) { return this.#client.del(`/organizations/${organizationId}/hiring-documents/${documentId}`); }
    /** Renders { content } with sample data. */
    preview(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/hiring-documents/preview`, data); }
}
