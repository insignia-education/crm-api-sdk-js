/** Job postings anyone can browse, and the signed-in person's own applications. */
export default class Jobs {
    #client;
    constructor(client) { this.#client = client; }

    list(params) { return this.#client.get('/jobs', params); }
    get(jobId) { return this.#client.get(`/jobs/${jobId}`); }
    /** ref: the posting's slug or id. */
    getByOrganization(username, ref) { return this.#client.get(`/organizations/public/${username}/jobs/${ref}`); }
    apply(jobId, data) { return this.#client.post(`/jobs/${jobId}/apply`, data); }
    /** null when the person has not applied. */
    myApplication(jobId) { return this.#client.get(`/jobs/${jobId}/application`); }
    myApplications() { return this.#client.get(`/me/applications`); }
    withdrawApplication(applicationId) { return this.#client.post(`/me/applications/${applicationId}/withdraw`); }
}
