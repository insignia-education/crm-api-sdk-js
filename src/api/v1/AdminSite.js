/** Taking down pages that break the rules. Administrators only. */
export default class AdminSite {
    #client;
    constructor(client) { this.#client = client; }

    /** data: { username, type: 'page'|'post', slug, reason }. */
    block(data)           { return this.#client.post('/admin/site/block', data); }
    /** A page of what is taken down, newest first: { entry_id, organization, type, title, slug, reason, blocked_at }. params: { page, per_page }. */
    blocked(params)       { return this.#client.get('/admin/site/blocked', params); }
    unblock(entryId)      { return this.#client.post(`/admin/site/${entryId}/unblock`); }
}
