/** Organization addresses on the map. */
export default class Places {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { lat, lng, radius_km, categories }. */
    organizationsNear(params)       { return this.#client.get('/places/organizations/near', params); }
    /** One place's card. params: { lat, lng }, to give the distance. */
    organization(addressId, params) { return this.#client.get(`/places/organizations/${addressId}`, params); }
}
