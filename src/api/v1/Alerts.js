/**
 * The bars an organization shows at the bottom of its site, of its members' dashboard, or of both. As written:
 * { id, message: { es, en }, link_label: { es, en }, link_url, on_site, on_dashboard, enabled, starts_at, ends_at }. As
 * shown: { id, message, link: { url, label } | null, organization, color }.
 */
export default class Alerts {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)               { return this.#client.get(`/organizations/${organizationId}/alerts`); }
    create(organizationId, data)       { return this.#client.put(`/organizations/${organizationId}/alerts`, data); }
    edit(organizationId, alertId, data) { return this.#client.patch(`/organizations/${organizationId}/alerts/${alertId}`, data); }
    delete(organizationId, alertId)    { return this.#client.del(`/organizations/${organizationId}/alerts/${alertId}`); }

    /** What the signed-in person has to see in the dashboard now. params: { language: 'es' | 'en' }. */
    mine(params)                       { return this.#client.get('/users/me/alerts', params); }
    /** action: 'snooze' (a day) | 'close' (for good). */
    answerMine(alertId, action)        { return this.#client.post(`/users/me/alerts/${alertId}`, { action }); }

    /** What a visitor of the site has to see now; the session, if there is one, leaves out what the person closed. */
    onSite(username, params)           { return this.#client.get(`/public/${encodeURIComponent(username)}/alerts`, params); }
    /** Resolves to whether it was saved: only with a session. Without one, the browser has to remember it. */
    answerOnSite(username, alertId, action) { return this.#client.post(`/public/${encodeURIComponent(username)}/alerts/${alertId}`, { action }); }
}
