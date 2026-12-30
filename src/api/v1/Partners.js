/**
 * Partners: whoever sells Zaarpa to their own organizations. Their team reads; the rest is for Zaarpa's employees, except
 * the team itself, which its managers change too.
 *
 * A partner: { id, name, slug, discount_percent, monthly_fee, billing_mode: 'direct'|'prepaid'|'monthly', credit_limit,
 * contact_email, billing_details, social_login }. With get(), its brand too: { name, logo, icon, color, button_color,
 * sender_email, social_login, domain: { host, verified_at, records } | null }; null for Zaarpa's own.
 */
export default class Partners {
    #client;
    constructor(client) { this.#client = client; }

    /** The ones the person works for; every one for employees. */
    list()                     { return this.#client.get('/partners'); }
    /** With its team and whether the person may change it (can_manage). */
    get(id)                    { return this.#client.get(`/partners/${id}`); }
    /** A page of its organizations with how much each used, as numbers only. params: { month (YYYY-MM), page, per_page }. */
    usage(id, params)          { return this.#client.get(`/partners/${id}/usage`, params); }
    /** A month of its account: balance, totals, what each organization was given and every line. params: { month }. */
    account(id, params)        { return this.#client.get(`/partners/${id}/account`, params); }
    /** Its bills, newest first, with the private link that pays each (url). */
    bills(id)                  { return this.#client.get(`/partners/${id}/bills`); }
    /** Its managers: what credit costs before buying it. data: { packs, users, storage }, as quoteCredit. */
    quotePrepaid(id, data)     { return this.#client.post(`/partners/${id}/prepaid/quote`, data); }
    /** Answers { url }: where PayPal takes the payment. data: as quotePrepaid plus { total }, the total of the quote. */
    prepay(id, data)           { return this.#client.post(`/partners/${id}/prepaid`, data); }
    /** Adds someone who has an account, or changes them. data: { email, can_manage }. */
    setUser(id, data)          { return this.#client.put(`/partners/${id}/users`, data); }
    removeUser(id, userId)     { return this.#client.del(`/partners/${id}/users/${userId}`); }

    /** How its clients see the product. data: { brand_name, color, button_color, sender_email }; logo_url or icon_url as null take the image away. Answers the brand. */
    setBrand(id, data)         { return this.#client.patch(`/partners/${id}/brand`, data); }
    /** A FormData with kind ('logo', or 'icon': a square PNG of 512 pixels or more) and file. */
    setBrandImage(id, formData) { return this.#client.upload(`/partners/${id}/brand/image`, formData); }
    /** Where its clients open the dashboard. It works once the records it answers are published. data: { host }. */
    setDomain(id, data)        { return this.#client.put(`/partners/${id}/domain`, data); }
    checkDomain(id)            { return this.#client.post(`/partners/${id}/domain/check`); }
    removeDomain(id)           { return this.#client.del(`/partners/${id}/domain`); }

    /** Employees only, as everything below. */
    create(data)               { return this.#client.put('/staff/partners', data); }
    /** Only what changed. */
    edit(id, data)             { return this.#client.patch(`/staff/partners/${id}`, data); }
    /** Organizations by name or username, with their partner. params: { q }. */
    searchOrganizations(params) { return this.#client.get('/staff/partners/organizations', params); }
    /** Makes the organization one of this partner's. */
    setOrganization(id, organizationId) { return this.#client.put(`/staff/partners/${id}/organizations/${organizationId}`); }
    /** Writes down money the partner paid, or a correction. data: { kind: 'payment'|'adjustment', amount, note }. */
    record(id, data)           { return this.#client.post(`/staff/partners/${id}/movements`, data); }
    /** Bills what it owes now and emails it. Every month does it by itself. */
    bill(id)                   { return this.#client.post(`/staff/partners/${id}/bills`); }
    /** action: 'send' (again), 'paid' (some other way) or 'cancel'. */
    changeBill(id, billId, action) { return this.#client.post(`/staff/partners/${id}/bills/${billId}/${action}`); }
    /** What the credit would cost. data: { organization_id, packs: { conversations, ... }, users: { quantity, months }, storage: { quantity, months } }. */
    quoteCredit(id, data)      { return this.#client.post(`/staff/partners/${id}/credit/quote`, data); }
    /** Gives it at once, on the partner's account. data: as quoteCredit plus { total }, the total of the quote. */
    giveCredit(id, data)       { return this.#client.post(`/staff/partners/${id}/credit`, data); }
}
