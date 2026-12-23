/** The signed-in customer's own area. */
export default class Portal {
    #client;
    constructor(client) { this.#client = client; }

    /** Agrees to share the customer's data with { organization_id }. */
    acceptOrganizationConsent(data) { return this.#client.post('/portal/organization-consent', data); }
    /** The customer's answers to extra fields, across organizations. */
    extraFields()                { return this.#client.get('/portal/extra-fields'); }
    deleteExtraField(answerId)   { return this.#client.del(`/portal/extra-fields/${answerId}`); }
    documentTypes() { return this.#client.get(`/portal/document-types`); }
    documents() { return this.#client.get(`/portal/documents`); }
    uploadDocument(formData) { return this.#client.upload(`/portal/documents`, formData); }
    deleteDocument(documentId) { return this.#client.del(`/portal/documents/${documentId}`); }
    documentAccess() { return this.#client.get(`/portal/document-access`); }
    approveDocumentAccess(grantId) { return this.#client.post(`/portal/document-access/${grantId}/approve`); }
    denyDocumentAccess(grantId) { return this.#client.post(`/portal/document-access/${grantId}/deny`); }
    revokeDocumentAccess(grantId) { return this.#client.post(`/portal/document-access/${grantId}/revoke`); }
    addresses() { return this.#client.get(`/portal/addresses`); }
    createAddress(data) { return this.#client.put(`/portal/addresses`, data); }
    editAddress(addressId, data) { return this.#client.patch(`/portal/addresses/${addressId}`, data); }
    deleteAddress(addressId) { return this.#client.del(`/portal/addresses/${addressId}`); }
    markMainAddress(addressId) { return this.#client.post(`/portal/addresses/${addressId}/mark-main`); }
    addressAccess() { return this.#client.get(`/portal/address-access`); }
    approveAddressAccess(grantId, data) { return this.#client.post(`/portal/address-access/${grantId}/approve`, data); }
    denyAddressAccess(grantId) { return this.#client.post(`/portal/address-access/${grantId}/deny`); }
    revokeAddressAccess(grantId) { return this.#client.post(`/portal/address-access/${grantId}/revoke`); }
    redeemAddressShareToken(data) { return this.#client.post(`/portal/address-access-share-tokens/redeem`, data); }
    medicalRecords() { return this.#client.get(`/portal/medical-records`); }
    medicalDocuments() { return this.#client.get(`/portal/medical-documents`); }
    medicalAccess() { return this.#client.get(`/portal/medical-access`); }
    approveMedicalAccess(grantId) { return this.#client.post(`/portal/medical-access/${grantId}/approve`); }
    denyMedicalAccess(grantId) { return this.#client.post(`/portal/medical-access/${grantId}/deny`); }
    revokeMedicalAccess(grantId) { return this.#client.post(`/portal/medical-access/${grantId}/revoke`); }
    redeemMedicalShareToken(data) { return this.#client.post(`/portal/share-tokens/redeem`, data); }
    /** The channel accounts linked to the customer. */
    assets() { return this.#client.get(`/portal/assets`); }
    /** channel: whatsapp, facebook, instagram, telegram or email. */
    deleteAsset(channel, assetId) { return this.#client.del(`/portal/assets/${channel}/${assetId}`); }
}
