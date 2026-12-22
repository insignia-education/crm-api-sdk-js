/**
 * The calls of the render worker. It is a machine, not a user: it proves itself with a header given to the client
 * with configure({ headers }).
 */
export default class InternalRenders {
    #client;
    constructor(client) { this.#client = client; }

    /** The next job, or null when there is none. */
    claim() { return this.#client.post('/internal/renders/claim'); }
    /** data: { progress }, 0 to 100. */
    progress(renderId, data) { return this.#client.post(`/internal/renders/${renderId}/progress`, data); }
    /** data: { key } of the stored result, or a FormData with the file. */
    complete(renderId, data) {
        const path = `/internal/renders/${renderId}/complete`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    /** data: { error }. */
    fail(renderId, data) { return this.#client.post(`/internal/renders/${renderId}/fail`, data); }
}
