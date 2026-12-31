/**
 * Writing an organization's pages, posts and landing pages. Needs can_manage_pages. Translations are { es?, en? }, each
 * { title, slug, excerpt, blocks, seo_title, seo_description, canonical_url, share_file_id, share_title, share_description }; a language sent as null is
 * removed. What visitors read changes only when an entry is published.
 */
export default class Site {
    #client;
    constructor(client) { this.#client = client; }

    #path(organizationId, rest) { return `/organizations/${organizationId}/site/${rest}`; }

    /** A page of entries without their blocks. params: { type, status, category_id, search, page, per_page }. */
    entries(organizationId, params)         { return this.#client.get(this.#path(organizationId, 'entries'), params); }
    entry(organizationId, entryId)          { return this.#client.get(this.#path(organizationId, `entries/${entryId}`)); }
    /** data: { type: 'page'|'post'|'landing'|'project', translations, parent_id, cover_file_id, noindex, show_in_menu, menu_id, category_ids }.
     * Posts also take hero (what is at the top in place of the cover: a block of type image, gallery, slider or video, or { type: 'none' }) and comments (whether people can comment). */
    createEntry(organizationId, data)       { return this.#client.put(this.#path(organizationId, 'entries'), data); }
    /** Changes the draft. With data.version, answers 409 when someone else saved since it was read. */
    editEntry(organizationId, entryId, data) { return this.#client.patch(this.#path(organizationId, `entries/${entryId}`), data); }
    deleteEntry(organizationId, entryId)    { return this.#client.del(this.#path(organizationId, `entries/${entryId}`)); }
    /** data: { at } to publish later. */
    publish(organizationId, entryId, data)  { return this.#client.post(this.#path(organizationId, `entries/${entryId}/publish`), data); }
    unpublish(organizationId, entryId)      { return this.#client.post(this.#path(organizationId, `entries/${entryId}/unpublish`)); }
    /** { url, expires_at }: a private link to the draft. data: { language }. */
    preview(organizationId, entryId, data)  { return this.#client.post(this.#path(organizationId, `entries/${entryId}/preview`), data); }
    versions(organizationId, entryId)       { return this.#client.get(this.#path(organizationId, `entries/${entryId}/versions`)); }
    /** Puts an earlier publish back into the draft. */
    restoreVersion(organizationId, entryId, versionId) { return this.#client.post(this.#path(organizationId, `entries/${entryId}/versions/${versionId}/restore`)); }
    /** { forms, booking_types, webchats, help_categories, images }: what blocks can point to. */
    options(organizationId)                 { return this.#client.get(this.#path(organizationId, 'options')); }

    categories(organizationId)              { return this.#client.get(this.#path(organizationId, 'categories')); }
    /** data: { names: { es?, en? }, slug, position }. */
    createCategory(organizationId, data)    { return this.#client.put(this.#path(organizationId, 'categories'), data); }
    editCategory(organizationId, categoryId, data) { return this.#client.patch(this.#path(organizationId, `categories/${categoryId}`), data); }
    deleteCategory(organizationId, categoryId) { return this.#client.del(this.#path(organizationId, `categories/${categoryId}`)); }

    /** The pages every site has (home, blog, portfolio, contact and the policies), each with its own version's id or null. */
    defaults(organizationId)                { return this.#client.get(this.#path(organizationId, 'defaults')); }
    /** Makes the organization's own editable version of one; the entry. */
    customizeDefault(organizationId, key)   { return this.#client.post(this.#path(organizationId, `defaults/${key}`)); }
    /** How many paid pages and posts are used and allowed. */
    usage(organizationId)                   { return this.#client.get(this.#path(organizationId, 'usage')); }

    /**
     * { menus: [{ id, name, is_default, items }], automatic: items }: "automatic" is what the site shows while it has no
     * menus. An item is { label: { es?, en? }, entry_id | page ('home', 'blog'...) | url, button, children: [items] }.
     */
    menus(organizationId)                   { return this.#client.get(this.#path(organizationId, 'menus')); }
    /** data: { name, items, is_default }. The first one is the default. A page chooses another with its menu_id, or none with 0. */
    createMenu(organizationId, data)        { return this.#client.put(this.#path(organizationId, 'menus'), data); }
    editMenu(organizationId, menuId, data)  { return this.#client.patch(this.#path(organizationId, `menus/${menuId}`), data); }
    deleteMenu(organizationId, menuId)      { return this.#client.del(this.#path(organizationId, `menus/${menuId}`)); }

    /** A page of what people wrote under the posts: { id, name, body, hidden, entry, created_at }. params: { entry_id, page }. */
    comments(organizationId, params)        { return this.#client.get(this.#path(organizationId, 'comments'), params); }
    /** Hides a comment from visitors, or shows it again with hidden false. */
    hideComment(organizationId, commentId, hidden = true) { return this.#client.patch(this.#path(organizationId, `comments/${commentId}`), { hidden }); }
    deleteComment(organizationId, commentId) { return this.#client.del(this.#path(organizationId, `comments/${commentId}`)); }

    settings(organizationId)                { return this.#client.get(this.#path(organizationId, 'settings')); }
    /** data: { home_entry_id, menu: [{ label: { es, en }, url }], color, font, logo_file_id, share_file_id, blog_name }. */
    saveSettings(organizationId, data)      { return this.#client.patch(this.#path(organizationId, 'settings'), data); }
}
