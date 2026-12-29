/** An organization's own listings, payment methods, shipping rates and orders. */
export default class OrganizationMarketplace {
    #client;
    constructor(client) { this.#client = client; }

    /** A page of 20, the newest first. params: { page }. */
    listings(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/marketplace/listings`, params); }
    listing(organizationId, listingId) { return this.#client.get(`/organizations/${organizationId}/marketplace/listings/${listingId}`); }
    createListing(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/marketplace/listings`, data); }
    editListing(organizationId, listingId, data) { return this.#client.patch(`/organizations/${organizationId}/marketplace/listings/${listingId}`, data); }
    publishListing(organizationId, listingId) { return this.#client.post(`/organizations/${organizationId}/marketplace/listings/${listingId}/publish`); }
    pauseListing(organizationId, listingId) { return this.#client.post(`/organizations/${organizationId}/marketplace/listings/${listingId}/pause`); }
    archiveListing(organizationId, listingId) { return this.#client.post(`/organizations/${organizationId}/marketplace/listings/${listingId}/archive`); }
    deleteListing(organizationId, listingId) { return this.#client.del(`/organizations/${organizationId}/marketplace/listings/${listingId}`); }
    paymentMethods(organizationId) { return this.#client.get(`/organizations/${organizationId}/marketplace/payment-methods`); }
    createPaymentMethod(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/marketplace/payment-methods`, data); }
    editPaymentMethod(organizationId, methodId, data) { return this.#client.patch(`/organizations/${organizationId}/marketplace/payment-methods/${methodId}`, data); }
    togglePaymentMethod(organizationId, methodId) { return this.#client.post(`/organizations/${organizationId}/marketplace/payment-methods/${methodId}/toggle`); }
    deletePaymentMethod(organizationId, methodId) { return this.#client.del(`/organizations/${organizationId}/marketplace/payment-methods/${methodId}`); }
    shippingRates(organizationId) { return this.#client.get(`/organizations/${organizationId}/marketplace/shipping-rates`); }
    saveShippingRate(organizationId, data) { return this.#client.put(`/organizations/${organizationId}/marketplace/shipping-rates`, data); }
    deleteShippingRate(organizationId, rateId) { return this.#client.del(`/organizations/${organizationId}/marketplace/shipping-rates/${rateId}`); }
    orders(organizationId) { return this.#client.get(`/organizations/${organizationId}/marketplace/orders`); }
    verifyOrder(organizationId, orderId) { return this.#client.post(`/organizations/${organizationId}/marketplace/orders/${orderId}/verify`); }
    rejectOrder(organizationId, orderId, data) { return this.#client.post(`/organizations/${organizationId}/marketplace/orders/${orderId}/reject`, data); }
    fulfillOrder(organizationId, orderId) { return this.#client.post(`/organizations/${organizationId}/marketplace/orders/${orderId}/fulfill`); }
}
