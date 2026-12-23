/** The Telegram bots an organization has connected. */
export default class TelegramBots {
    #client;
    constructor(client) { this.#client = client; }

    list(organizationId, params)         { return this.#client.get(`/organizations/${organizationId}/telegram`, params); }
    create(organizationId, data)         { return this.#client.put(`/organizations/${organizationId}/telegram`, data); }
    edit(organizationId, botId, data)    { return this.#client.patch(`/organizations/${organizationId}/telegram/${botId}`, data); }
    install(organizationId, botId, data) { return this.#client.post(`/organizations/${organizationId}/telegram/${botId}/install`, data); }
}
