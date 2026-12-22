/** Taking down pages that break the rules. Administrators only. */
export default class AdminSite {
    #client;
    constructor(client) { this.#client = client; }

    /** data: { username, type: 'page'|'post', slug, reason }. */
    block(data)           { return this.#client.post('/admin/site/block', data); }
    unblock(entryId)      { return this.#client.post(`/admin/site/${entryId}/unblock`); }
}
