/** The public marketplace, and the signed-in buyer's cart and orders. */
export default class Marketplace {
    #client;
    constructor(client) { this.#client = client; }

    listings(params) { return this.#client.get('/marketplace/listings', params); }
    listing(listingId) { return this.#client.get(`/marketplace/listings/${listingId}`); }
    /** What a store accepts at checkout. */
    paymentMethods(organizationId) { return this.#client.get(`/marketplace/organizations/${organizationId}/payment-methods`); }
    shippingRates(organizationId) { return this.#client.get(`/marketplace/organizations/${organizationId}/shipping-rates`); }
    cart() { return this.#client.get(`/marketplace/cart`); }
    /** data: { listing_id, quantity, variant_id }. */
    addToCart(data) { return this.#client.post(`/marketplace/cart`, data); }
    updateCartItem(listingId, data) { return this.#client.patch(`/marketplace/cart/${listingId}`, data); }
    removeCartItem(listingId, variantId = null) { return this.#client.del(`/marketplace/cart/${listingId}${variantId ? `?variant_id=${variantId}` : ''}`); }
    checkout(data) { return this.#client.post(`/marketplace/checkout`, data); }
    orders() { return this.#client.get(`/me/marketplace-orders`); }
    order(orderId) { return this.#client.get(`/me/marketplace-orders/${orderId}`); }
    uploadOrderProof(orderId, formData) { return this.#client.upload(`/me/marketplace-orders/${orderId}/proof`, formData); }
    createPaypalOrder(orderId) { return this.#client.post(`/me/marketplace-orders/${orderId}/paypal/create`); }
    capturePaypalOrder(orderId) { return this.#client.post(`/me/marketplace-orders/${orderId}/paypal/capture`); }
}
