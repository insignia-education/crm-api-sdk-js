/** An organization's logos, colours, fonts and text presets. */
export default class BrandKit {
    #client;
    constructor(client) { this.#client = client; }

    get(organizationId)          { return this.#client.get(`/organizations/${organizationId}/brand-kit`); }
    update(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/brand-kit`, data); }
    /** data: { file_id }, a file of the organization. */
    setLogo(organizationId, variant, data) { return this.#client.put(`/organizations/${organizationId}/brand-kit/logos/${variant}`, data); }
    removeLogo(organizationId, variant)    { return this.#client.del(`/organizations/${organizationId}/brand-kit/logos/${variant}`); }
    /** The font catalog. params: { search, category, limit, offset }. */
    fonts(params)                { return this.#client.get('/fonts', params); }
}
