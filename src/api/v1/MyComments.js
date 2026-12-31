/** What the signed-in person comments on organizations' posts. Writing needs a confirmed email. */
export default class MyComments {
    #client;
    constructor(client) { this.#client = client; }

    /** { title, organization, url, name, mine: [{ id, body, hidden, created_at }] }: the post and what they wrote there. params: { language }. */
    thread(entryId, params) { return this.#client.get(`/users/me/site-comments/entries/${entryId}`, params); }
    /** data: { body }. */
    create(entryId, data)   { return this.#client.post(`/users/me/site-comments/entries/${entryId}`, data); }
    delete(commentId)       { return this.#client.del(`/users/me/site-comments/${commentId}`); }
}
