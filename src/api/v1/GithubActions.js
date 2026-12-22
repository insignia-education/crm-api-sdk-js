/** CI runs of the platform's repositories, for administrators. */
export default class GithubActions {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { limit }. */
    status(params)         { return this.#client.get('/admin/actions/status', params); }
    jobs(repo, runId)      { return this.#client.get(`/admin/actions/${repo}/runs/${runId}/jobs`); }
    rerunJob(repo, jobId)  { return this.#client.post(`/admin/actions/${repo}/jobs/${jobId}/rerun`); }
}
