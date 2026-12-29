/** Numbers about an organization. Date ranges are { from, to } as Y-m-d, both included. */
export default class Reports {
    #client;
    constructor(client) { this.#client = client; }

    /** params: { provider, from, to }. */
    aiUsage(organizationId, params)       { return this.#client.get(`/organizations/${organizationId}/reports/ai-usage`, params); }
    /** The organization's AI usage as a whole. */
    usage(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/ai-usage`, params); }
    conversations(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/reports/conversations`, params); }
    /** The connected social accounts. */
    social(organizationId)                { return this.#client.get(`/organizations/${organizationId}/reports/social`); }
    /** params: { instagram_id, from, to }. */
    instagram(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/reports/instagram`, params); }
    instagramAudience(organizationId, params)  { return this.#client.get(`/organizations/${organizationId}/reports/instagram/audience`, params); }
    /** params: { instagram_id, timezone }. */
    instagramBestTimes(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/reports/instagram/best-times`, params); }
    /** data: { instagram_id }. */
    instagramSync(organizationId, data)   { return this.#client.post(`/organizations/${organizationId}/reports/instagram/sync`, data); }

    // Sales reports. params: { from, to, pipeline_id, user_id (0: nobody), source }. Days are the organization's and
    // the answer says which were used: { from, to, timezone, ... }.

    /** Leads created per day, by source and by owner, next to the period of the same length just before. */
    newLeads(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/reports/new-leads`, params); }
    /** How far the leads created in the period got, stage by stage of one pipeline. */
    funnel(organizationId, params)       { return this.#client.get(`/organizations/${organizationId}/reports/funnel`, params); }
    /** Won and lost leads by their owner at closing, with amounts per currency. */
    sales(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/reports/sales`, params); }
    /** How long customers waited for a reply, for the team, per member and for assistants. */
    responseTime(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/reports/response-time`, params); }
    /** Tasks done, done late and overdue, per member. */
    tasks(organizationId, params)        { return this.#client.get(`/organizations/${organizationId}/reports/tasks`, params); }
    /**
     * The open leads' amount times their stage's probability, by expected month, owner and currency. params:
     * { pipeline_id, user_id (0: nobody), from, to (months, Y-m), month (Y-m or 'unforecast': narrows the list of
     * leads only), page, per_page }. Resolves to { timezone, current_month, totals, months, unforecast, leads }.
     */
    forecast(organizationId, params)     { return this.#client.get(`/organizations/${organizationId}/reports/forecast`, params); }
    /** Each month's forecast as it stood when the month began, next to what was won. params: { pipeline_id, user_id, months }. */
    forecastHistory(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/reports/forecast/history`, params); }
    // The organization's own site, without cookies. params: { from, to }; by default, the last 30 days.

    /**
     * { totals, previous, days, pages, sources, campaigns, screens, languages, events, users, usage }. A visitor is
     * counted once a day; `users` names only the members and customers of the organization.
     */
    site(organizationId, params)          { return this.#client.get(`/organizations/${organizationId}/analytics`, params); }
    /** The most frequent values of a field of the events. params also takes { field, key }. */
    siteBreakdown(organizationId, params) { return this.#client.get(`/organizations/${organizationId}/analytics/breakdown`, params); }
    /** The events one by one, newest first. params also takes { key, field, value, page, per_page }. */
    siteEvents(organizationId, params)    { return this.#client.get(`/organizations/${organizationId}/analytics/events`, params); }
    /**
     * A sales report as a CSV Blob. report: 'new-leads' | 'funnel' | 'sales' | 'response-time' | 'tasks' | 'forecast';
     * params also takes lang: 'en' | 'es', the language of the file.
     */
    csv(organizationId, report, params)  { return this.#client.download(`/organizations/${organizationId}/reports/${report}`, { params: { ...params, format: 'csv' } }); }
}
