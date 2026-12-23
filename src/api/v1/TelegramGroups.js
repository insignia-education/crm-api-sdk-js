/** The Telegram groups an organization's bots are in. */
export default class TelegramGroups {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId)             { return this.#client.get(`/organizations/${organizationId}/telegram-groups`); }
    enable(organizationId, groupId)  { return this.#client.post(`/organizations/${organizationId}/telegram-groups/${groupId}/enable`); }
    disable(organizationId, groupId) { return this.#client.post(`/organizations/${organizationId}/telegram-groups/${groupId}/disable`); }
}
