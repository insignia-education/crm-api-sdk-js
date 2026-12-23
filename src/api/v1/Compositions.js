/** An organization's videos and presentations, their audios and their exports. */
export default class Compositions {
    #client;
    constructor(client) { this.#client = client; }

    /** The presentation behind a share link. Signing in is only needed when its visibility asks for it. */
    shared(shareToken) { return this.#client.get(`/public/compositions/${shareToken}`); }

    /** params: { kind }. */
    list(organizationId, params)             { return this.#client.get(`/organizations/${organizationId}/compositions`, params); }
    get(organizationId, compositionId)       { return this.#client.get(`/organizations/${organizationId}/compositions/${compositionId}`); }
    create(organizationId, data)             { return this.#client.post(`/organizations/${organizationId}/compositions`, data); }
    edit(organizationId, compositionId, data) { return this.#client.put(`/organizations/${organizationId}/compositions/${compositionId}`, data); }
    delete(organizationId, compositionId)    { return this.#client.del(`/organizations/${organizationId}/compositions/${compositionId}`); }
    /** data: { visibility }. */
    share(organizationId, compositionId, data) { return this.#client.put(`/organizations/${organizationId}/compositions/${compositionId}/share`, data); }
    /** What exporting it would cost. */
    estimate(organizationId, compositionId)  { return this.#client.get(`/organizations/${organizationId}/compositions/${compositionId}/estimate`); }
    /** data: { document_version, ops }. */
    patch(organizationId, compositionId, data) { return this.#client.post(`/organizations/${organizationId}/compositions/${compositionId}/patch`, data); }
    /** data: { version, document_version }. */
    restore(organizationId, compositionId, data) { return this.#client.post(`/organizations/${organizationId}/compositions/${compositionId}/restore`, data); }
    /** Asks an assistant to edit the document. */
    assist(organizationId, compositionId, data) { return this.#client.post(`/organizations/${organizationId}/compositions/${compositionId}/assistant`, data); }

    renders(organizationId, compositionId)   { return this.#client.get(`/organizations/${organizationId}/compositions/${compositionId}/renders`); }
    createRender(organizationId, compositionId, data) { return this.#client.post(`/organizations/${organizationId}/compositions/${compositionId}/renders`, data); }
    deleteRender(organizationId, compositionId, renderId) { return this.#client.del(`/organizations/${organizationId}/compositions/${compositionId}/renders/${renderId}`); }

    audios(organizationId, compositionId)    { return this.#client.get(`/organizations/${organizationId}/compositions/${compositionId}/audios`); }
    /** data is an object (a voice or a URL), or a FormData for an upload or a recording. */
    createAudio(organizationId, compositionId, data) {
        const path = `/organizations/${organizationId}/compositions/${compositionId}/audios`;
        return data instanceof FormData ? this.#client.upload(path, data) : this.#client.post(path, data);
    }
    /** The voices of a text-to-speech provider. */
    voices(organizationId, provider)         { return this.#client.get(`/organizations/${organizationId}/composition-voices/${provider}`); }
}
