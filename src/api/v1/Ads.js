/** Ad accounts of an organization, and their campaigns, ad sets and ads. */
export default class Ads {
    #client;
    constructor(client) { this.#client = client; }

    accounts(organizationId)                     { return this.#client.get(`/organizations/${organizationId}/ad-accounts`); }
    connectAccount(organizationId, data)         { return this.#client.post(`/organizations/${organizationId}/ad-accounts`, data); }
    disconnectAccount(organizationId, accountId) { return this.#client.del(`/organizations/${organizationId}/ad-accounts/${accountId}`); }
    /** Trades the code of Meta's sign-in for the ad accounts it gives access to. */
    metaLogin(organizationId, data)              { return this.#client.post(`/organizations/${organizationId}/ad-accounts/login`, data); }
    metaLoginConnect(organizationId, data)       { return this.#client.post(`/organizations/${organizationId}/ad-accounts/login/connect`, data); }
    googleLogin(organizationId)                  { return this.#client.post(`/organizations/${organizationId}/ad-accounts/google`); }
    googleLoginConnect(organizationId, data)     { return this.#client.post(`/organizations/${organizationId}/ad-accounts/google/picked`, data); }

    /** params: { date_preset }, here and for adSets and ads. */
    campaigns(organizationId, accountId, params)       { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/campaigns`, params); }
    createCampaign(organizationId, accountId, data)    { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/campaigns`, data); }
    campaignStatus(organizationId, accountId, campaignId, data) { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/campaigns/${campaignId}/status`, data); }
    adSets(organizationId, accountId, campaignId, params)    { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/campaigns/${campaignId}/adsets`, params); }
    createAdSet(organizationId, accountId, campaignId, data) { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/campaigns/${campaignId}/adsets`, data); }
    ads(organizationId, accountId, adSetId, params)    { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/adsets/${adSetId}/ads`, params); }
    createAd(organizationId, accountId, adSetId, data) { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/adsets/${adSetId}/ads`, data); }

    /** level is campaigns, adsets or ads. */
    editObject(organizationId, accountId, level, objectId, data) { return this.#client.patch(`/organizations/${organizationId}/ad-accounts/${accountId}/${level}/${objectId}`, data); }
    objectStatus(organizationId, accountId, objectId, data)      { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/objects/${objectId}/status`, data); }
    deleteObject(organizationId, accountId, objectId)            { return this.#client.del(`/organizations/${organizationId}/ad-accounts/${accountId}/objects/${objectId}`); }
    duplicateObject(organizationId, accountId, objectId)         { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/objects/${objectId}/duplicate`); }

    assets(organizationId, accountId)                   { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/assets`); }
    /** params: { type, q }. */
    targetingSearch(organizationId, accountId, params)  { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/targeting-search`, params); }
    /** params.breakdowns is a list, sent as breakdowns[]. */
    insights(organizationId, accountId, { breakdowns = [], ...params } = {}) {
        const query = new URLSearchParams([
            ...Object.entries(params).filter(([, value]) => value !== undefined && value !== null),
            ...breakdowns.map((breakdown) => ['breakdowns[]', breakdown]),
        ]).toString();
        return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/insights${query ? `?${query}` : ''}`);
    }
    /** params: { format }. */
    preview(organizationId, accountId, adId, params)    { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/ads/${adId}/preview`, params); }
    uploadVideo(organizationId, accountId, data)        { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/videos`, data); }
    /** form: a FormData with the `image`. */
    uploadImage(organizationId, accountId, form)        { return this.#client.upload(`/organizations/${organizationId}/ad-accounts/${accountId}/images`, form); }
    leadForms(organizationId, accountId, pageId)        { return this.#client.get(`/organizations/${organizationId}/ad-accounts/${accountId}/pages/${pageId}/lead-forms`); }
    createLeadForm(organizationId, accountId, pageId, data) { return this.#client.post(`/organizations/${organizationId}/ad-accounts/${accountId}/pages/${pageId}/lead-forms`, data); }
}
