/**
 * The signed-in person's push notifications. events: 'new_message', 'lead_assigned', 'task_due', 'ticket', 'mention'.
 */
export default class MyNotifications {
    #client;
    constructor(client) { this.#client = client; }

    /** { public_key, data: [{ id, device, last_used_at, failed_at }] }; public_key is null where push is not set up. */
    subscriptions() { return this.#client.get('/me/push-subscriptions'); }
    /** data: { endpoint, keys: { p256dh, auth }, device }, as PushSubscription.toJSON() gives the first two. */
    subscribe(data) { return this.#client.put('/me/push-subscriptions', data); }
    unsubscribe(endpoint) { return this.#client.del('/me/push-subscriptions', { endpoint }); }
    /** { events: { new_message: true, ... }, quiet_hours: { from, to, timezone } | null }. */
    settings() { return this.#client.get('/me/notification-settings'); }
    /** What is left out stays; quiet_hours: null switches them off. */
    saveSettings(data) { return this.#client.patch('/me/notification-settings', data); }
}
