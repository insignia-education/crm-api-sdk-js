/** An organization's own posts and their publication. */
export default class Posts {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { scheduled: 1 | 0 }. */
    list(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/posts`, params); }
    create(organizationId, data)         { return this.#client.post(`/organizations/${organizationId}/posts`, data); }
    edit(organizationId, postId, data)   { return this.#client.put(`/organizations/${organizationId}/posts/${postId}`, data); }
    delete(organizationId, postId)       { return this.#client.del(`/organizations/${organizationId}/posts/${postId}`); }
    /** Publishes now to the post's destinations, retrying the ones that failed. */
    publish(organizationId, postId)      { return this.#client.post(`/organizations/${organizationId}/posts/${postId}/publish`); }
    unschedule(organizationId, postId, data) { return this.#client.post(`/organizations/${organizationId}/posts/${postId}/unschedule`, data); }
    generate(organizationId, data)       { return this.#client.post(`/organizations/${organizationId}/posts/generate`, data); }
    generateImage(organizationId, data)  { return this.#client.post(`/organizations/${organizationId}/posts/generate-image`, data); }
    generateVideo(organizationId, postId, data) { return this.#client.post(`/organizations/${organizationId}/posts/${postId}/generate-video`, data); }
}
