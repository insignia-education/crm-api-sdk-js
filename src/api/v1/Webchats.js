/** The chat boxes an organization puts on its sites. data: { title, color, greeting, allowed_sites, enabled }. */
export default class Webchats {
    #client;
    constructor(client) { this.#client = client; }

    /** Each with its key, embed_url and script_url. */
    list(organizationId)                  { return this.#client.get(`/organizations/${organizationId}/webchats`); }
    create(organizationId, data)          { return this.#client.put(`/organizations/${organizationId}/webchats`, data); }
    edit(organizationId, webchatId, data) { return this.#client.patch(`/organizations/${organizationId}/webchats/${webchatId}`, data); }
    delete(organizationId, webchatId)     { return this.#client.del(`/organizations/${organizationId}/webchats/${webchatId}`); }
}
