/** An organization's pages and blog as anyone reads them. No session. language: 'es' | 'en'. */
export default class PublicSite {
    #client;
    constructor(client) { this.#client = client; }

    #path(username, rest = '') { return `/public/${encodeURIComponent(username)}/site${rest}`; }

    /** { organization, logo, color, font, blog_name, has_posts, home, menu }. */
    get(username, params)             { return this.#client.get(this.#path(username), params); }
    /** A page or landing page, or { moved_to } when the asked language has it at another address. */
    page(username, slug, params)      { return this.#client.get(this.#path(username, `/pages/${encodeURIComponent(slug)}`), params); }
    /** A page of the blog. params: { language, category, page, per_page }. */
    posts(username, params)           { return this.#client.get(this.#path(username, '/posts'), params); }
    post(username, slug, params)      { return this.#client.get(this.#path(username, `/posts/${encodeURIComponent(slug)}`), params); }
    /** The draft behind a private link. */
    preview(token, params)            { return this.#client.get(`/public/site-preview/${encodeURIComponent(token)}`, params); }
    /** Every published entry, for a sitemap. params: { page, per_page }. */
    sitemap(params)                   { return this.#client.get('/public/site-sitemap', params); }
    /** Counts one more view of an entry. */
    view(username, entryId)           { return this.#client.post(this.#path(username, `/entries/${encodeURIComponent(entryId)}/view`)); }
}
