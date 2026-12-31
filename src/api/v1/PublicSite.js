/** An organization's pages and blog as anyone reads them. No session. language: 'es' | 'en'. */
export default class PublicSite {
    #client;
    constructor(client) { this.#client = client; }

    #path(username, rest = '') { return `/public/${encodeURIComponent(username)}/site${rest}`; }

    /** { organization, logo, color, font, blog_name, has_posts, home, menu }. */
    get(username, params)             { return this.#client.get(this.#path(username), params); }
    /** One of the pages every site has: home (404 without one of its own), blog, portfolio, contact, privacy, terms, data-deletion. */
    fixed(username, key, params)      { return this.#client.get(this.#path(username, `/fixed/${encodeURIComponent(key)}`), params); }
    /** A page or landing page, or { moved_to, path } when the asked language has it at another address. */
    page(username, slug, params)      { return this.#client.get(this.#path(username, `/pages/${encodeURIComponent(slug)}`), params); }
    /** A page of the blog. params: { language, category, page, per_page }. */
    posts(username, params)           { return this.#client.get(this.#path(username, '/posts'), params); }
    post(username, slug, params)      { return this.#client.get(this.#path(username, `/posts/${encodeURIComponent(slug)}`), params); }
    /** A page of the portfolio. params: { language, category, page, per_page }. */
    projects(username, params)        { return this.#client.get(this.#path(username, '/projects'), params); }
    project(username, slug, params)   { return this.#client.get(this.#path(username, `/projects/${encodeURIComponent(slug)}`), params); }
    /** The draft behind a private link. */
    preview(token, params)            { return this.#client.get(`/public/site-preview/${encodeURIComponent(token)}`, params); }
    /** Every published entry, for a sitemap. params: { page, per_page, username }: username for one organization's. */
    sitemap(params)                   { return this.#client.get('/public/site-sitemap', params); }
    /** A page of a post's comments, newest first: { id, name, team, body, created_at }. 404 when it takes none. params: { page }. */
    comments(username, entryId, params) { return this.#client.get(this.#path(username, `/entries/${encodeURIComponent(entryId)}/comments`), params); }
    /** Counts one more view of an entry. */
    view(username, entryId)           { return this.#client.post(this.#path(username, `/entries/${encodeURIComponent(entryId)}/view`)); }
}
