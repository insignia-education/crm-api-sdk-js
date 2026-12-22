/** Test coverage reports of the platform's repositories, for administrators. */
export default class CoverageReports {
    #client;
    constructor(client) { this.#client = client; }

    /** The report's full address, for a frame or a link. */
    url(repo) { return this.#client.url(`/admin/coverage/${repo}`); }
}
