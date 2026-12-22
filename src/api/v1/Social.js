/** Posts and comments of the organization's connected social accounts. */
export default class Social {
    #client;
    constructor(client) { this.#client = client; }

    posts(organizationId, params)          { return this.#client.get(`/organizations/${organizationId}/social/posts`, params); }
    post(organizationId, postId)           { return this.#client.get(`/organizations/${organizationId}/social/posts/${postId}`); }
    deletePost(organizationId, postId)     { return this.#client.del(`/organizations/${organizationId}/social/posts/${postId}`); }
    postInsights(organizationId, postId)   { return this.#client.get(`/organizations/${organizationId}/social/posts/${postId}/insights`); }
    threadsInsights(organizationId)        { return this.#client.get(`/organizations/${organizationId}/social/insights/threads`); }
    likePost(organizationId, postId)       { return this.#client.post(`/organizations/${organizationId}/social/posts/${postId}/like`); }
    unlikePost(organizationId, postId)     { return this.#client.del(`/organizations/${organizationId}/social/posts/${postId}/like`); }
    comments(organizationId, postId, params)    { return this.#client.get(`/organizations/${organizationId}/social/posts/${postId}/comments`, params); }
    /** A comment on the post, or a reply when data has parent_comment_id. */
    createComment(organizationId, postId, data) { return this.#client.post(`/organizations/${organizationId}/social/posts/${postId}/comments`, data); }
    likeComment(organizationId, commentId)      { return this.#client.post(`/organizations/${organizationId}/social/comments/${commentId}/like`); }
    unlikeComment(organizationId, commentId)    { return this.#client.del(`/organizations/${organizationId}/social/comments/${commentId}/like`); }
    hideComment(organizationId, commentId)      { return this.#client.post(`/organizations/${organizationId}/social/comments/${commentId}/hide`); }
    unhideComment(organizationId, commentId)    { return this.#client.del(`/organizations/${organizationId}/social/comments/${commentId}/hide`); }
    deleteComment(organizationId, commentId)    { return this.#client.del(`/organizations/${organizationId}/social/comments/${commentId}`); }
    /** The latest sync run, or null. */
    syncStatus(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/social/sync`, params); }
    /** Queues a sync run and returns it. */
    sync(organizationId, data)             { return this.#client.post(`/organizations/${organizationId}/social/sync`, data); }
}
