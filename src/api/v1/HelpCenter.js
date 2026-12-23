/**
 * Writing an organization's help center. Needs can_manage_help_center. Translations are { en?, es? }; a language sent
 * as null is removed.
 */
export default class HelpCenter {
    #client;
    constructor(client) { this.#client = client; }

    /** [{ id, position, translations: { en?: { name }, es? } }], by position. */
    categories(organizationId)                  { return this.#client.get(`/organizations/${organizationId}/help/categories`); }
    /** data: { translations: { en?: { name }, es?: { name } }, position }. */
    createCategory(organizationId, data)        { return this.#client.put(`/organizations/${organizationId}/help/categories`, data); }
    editCategory(organizationId, categoryId, data) { return this.#client.patch(`/organizations/${organizationId}/help/categories/${categoryId}`, data); }
    /** Its articles stay, without a category. */
    deleteCategory(organizationId, categoryId)  { return this.#client.del(`/organizations/${organizationId}/help/categories/${categoryId}`); }

    /** A page of articles without their bodies. params: { status, category_id, search, page, per_page }. */
    articles(organizationId, params)            { return this.#client.get(`/organizations/${organizationId}/help/articles`, params); }
    article(organizationId, articleId)          { return this.#client.get(`/organizations/${organizationId}/help/articles/${articleId}`); }
    /**
     * A draft unless status is 'published'. data: { translations: { en?: { title, body }, es? }, slug, status,
     * category_id, position }; body is Markdown.
     */
    createArticle(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/help/articles`, data); }
    /** Only what is sent changes. */
    editArticle(organizationId, articleId, data) { return this.#client.patch(`/organizations/${organizationId}/help/articles/${articleId}`, data); }
    deleteArticle(organizationId, articleId)    { return this.#client.del(`/organizations/${organizationId}/help/articles/${articleId}`); }
    /** { body_html }: a Markdown body as the public page shows it. data: { body }. */
    preview(organizationId, data)               { return this.#client.post(`/organizations/${organizationId}/help/preview`, data); }
}
