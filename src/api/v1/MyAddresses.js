/** The signed-in person's own addresses, outside any organization. */
export default class MyAddresses {
    #client;
    constructor(client) { this.#client = client; }

    list() { return this.#client.get(`/me/addresses`); }
    create(data) { return this.#client.post(`/me/addresses`, data); }
    edit(addressId, data) { return this.#client.patch(`/me/addresses/${addressId}`, data); }
    markMain(addressId) { return this.#client.post(`/me/addresses/${addressId}/main`); }
    delete(addressId) { return this.#client.del(`/me/addresses/${addressId}`); }
}
