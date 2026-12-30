/** The brand of the partner a dashboard's address belongs to. No session. */
export default class PublicBrand {
    #client;
    constructor(client) { this.#client = client; }

    /** { name, logo, icon, color, button_color, social_login }, or null when the address is not a partner's. params: { host }. */
    get(params)                { return this.#client.get('/public/brand', params); }
    /** The address of its web app manifest, for the page's <link rel="manifest">. */
    manifestUrl(host)          { return this.#client.url(`/public/brand/manifest?host=${encodeURIComponent(host)}`); }
}
