/** An organization's avatars. */
export default class Avatars {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)                 { return this.#client.get(`/organizations/${organizationId}/avatars`); }
    generateImages(organizationId, data) { return this.#client.post(`/organizations/${organizationId}/avatars/generate-images`, data); }
    create(organizationId, data)         { return this.#client.post(`/organizations/${organizationId}/avatars`, data); }
    delete(organizationId, avatarId)     { return this.#client.del(`/organizations/${organizationId}/avatars/${avatarId}`); }
}
