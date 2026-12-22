/** An organization's job postings, their applicants and offers. */
export default class OrganizationJobs {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId) { return this.#client.get(`/organizations/${organizationId}/jobs`); }
    create(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/jobs`, data); }
    edit(organizationId, jobId, data) { return this.#client.patch(`/organizations/${organizationId}/jobs/${jobId}`, data); }
    publish(organizationId, jobId) { return this.#client.post(`/organizations/${organizationId}/jobs/${jobId}/publish`); }
    close(organizationId, jobId) { return this.#client.post(`/organizations/${organizationId}/jobs/${jobId}/close`); }
    delete(organizationId, jobId) { return this.#client.del(`/organizations/${organizationId}/jobs/${jobId}`); }
    /** data: { payment_methods }. */
    setPaymentMethods(organizationId, jobId, data) { return this.#client.put(`/organizations/${organizationId}/jobs/${jobId}/payment-methods`, data); }
    applications(organizationId, jobId) { return this.#client.get(`/organizations/${organizationId}/jobs/${jobId}/applications`); }
    /** data: { status }. */
    setApplicationStatus(organizationId, jobId, applicationId, data) { return this.#client.patch(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}`, data); }
    scheduleRound(organizationId, jobId, applicationId, data) { return this.#client.post(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/rounds`, data); }
    editRound(organizationId, jobId, applicationId, roundId, data) { return this.#client.patch(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/rounds/${roundId}`, data); }
    reject(organizationId, jobId, applicationId, data) { return this.#client.post(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/reject`, data); }
    createOffer(organizationId, jobId, applicationId, data) { return this.#client.put(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/offer`, data); }
    withdrawOffer(organizationId, jobId, applicationId, offerId) { return this.#client.post(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/offers/${offerId}/withdraw`); }
    offerDocument(organizationId, jobId, applicationId, offerId, documentId) { return this.#client.get(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/offers/${offerId}/documents/${documentId}`); }
    /** The PDF's full address, for a link. */
    offerDocumentPdfUrl(organizationId, jobId, applicationId, offerId, documentId) { return this.#client.url(`/organizations/${organizationId}/jobs/${jobId}/applications/${applicationId}/offers/${offerId}/documents/${documentId}/pdf`); }
}
