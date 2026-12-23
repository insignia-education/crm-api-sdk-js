/** An organization's help center as anyone reads it. No session. language: 'en' | 'es'. */
export default class PublicHelp {
    #client;
    constructor(client) { this.#client = client; }

    /** { categories: [{ ref, name, articles }], articles } */
    index(username, params)            { return this.#client.get(`/public/${encodeURIComponent(username)}/help`, params); }
    /** ref: a category's, as index gives it. */
    category(username, ref, params)    { return this.#client.get(`/public/${encodeURIComponent(username)}/help/categories/${encodeURIComponent(ref)}`, params); }
    /** The article, or { moved_to } for an address it had before. */
    article(username, slug, params)    { return this.#client.get(`/public/${encodeURIComponent(username)}/help/articles/${encodeURIComponent(slug)}`, params); }
    /** params: { q (at least 2 characters), language }. */
    search(username, params)           { return this.#client.get(`/public/${encodeURIComponent(username)}/help/search`, params); }
    /** data: { helpful, visitor_id (a random id the browser keeps) }. */
    vote(username, slug, data)         { return this.#client.post(`/public/${encodeURIComponent(username)}/help/articles/${encodeURIComponent(slug)}/vote`, data); }
    /** Every published article, for a sitemap. params: { page, per_page }. */
    sitemap(params)                    { return this.#client.get('/public/help-articles', params); }
}
