/** What the signed-in member has waiting in an organization, and their morning email of it. */
export default class WorkSummary {
    #client;
    constructor(client) { this.#client = client; }

    /**
     * { overdue_tasks: { count, tasks }, today_tasks: { count, tasks }, stuck_leads: { count, leads },
     * leads_without_task: { count, leads }, total, digest }. The lists hold the first of each; the counts are of all.
     */
    get(organizationId)             { return this.#client.get(`/organizations/${organizationId}/me/work-summary`); }
    /** data: { digest: boolean }. */
    setDigest(organizationId, data) { return this.#client.patch(`/organizations/${organizationId}/me/work-summary`, data); }
}
