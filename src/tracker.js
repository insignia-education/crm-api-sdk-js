/**
 * Cookie-less analytics in the browser, for an organization's site.
 *
 *   const tracker = new Tracker('https://api.example.com', { username: 'my-shop' })
 *   tracker.pageView()                             // path = location.pathname
 *   tracker.track('buy_button', { plan: 'pro' })   // up to 25 properties of up to 255 characters
 *
 * - No cookies or storage of its own, and no fingerprinting: the queue lives in memory. The API counts visitors with a
 *   hash that changes every day, strips the query from `path` and keeps only the host of `referrer`.
 * - The visitor's session, if they have one, goes with the request: the API then knows who it was.
 * - Nothing is sent with Do Not Track or Global Privacy Control.
 * - It never throws into the page: what fails is dropped.
 *
 * From @carissa-io/analytics-js. Copyright (c) 2026 Carissa, MIT License.
 */
export const BATCH_MAX = 20;
export const FIELDS_MAX = 25;
const VALUE_MAX = 255;
const KEY = /^[A-Za-z0-9_.:-]{1,100}$/;
const FIELD = /^[A-Za-z0-9_.-]{1,64}$/;

/** mobile < 768 px <= tablet < 1024 px <= desktop: never the exact size. */
export function screenBucket(width) {
    if (!Number.isFinite(width) || width <= 0) return undefined;
    if (width < 768) return 'mobile';
    return width < 1024 ? 'tablet' : 'desktop';
}

/** Whether the browser asks not to be tracked. */
export function privacySignal(nav = globalThis.navigator) {
    return nav?.doNotTrack === '1' || nav?.globalPrivacyControl === true;
}

/** What the API accepts: valid names, simple values with something in them, texts cut to 255 characters. */
function clean(fields) {
    const valid = Object.entries(fields).filter(([name, value]) => FIELD.test(name)
        && ((typeof value === 'string' && value !== '') || Number.isFinite(value) || typeof value === 'boolean'));
    return Object.fromEntries(valid.slice(0, FIELDS_MAX).map(([name, value]) => [name, typeof value === 'string' ? Array.from(value).slice(0, VALUE_MAX).join('') : value]));
}

export class Tracker {
    #url;
    #delay;
    #queue = [];
    #timer = null;
    #onHide = null;

    /**
     * @param {string} baseUrl  e.g. https://api.example.com
     * @param {{ username: string, flushDelay?: number }} options  flushDelay: ms to wait for more events before sending
     */
    constructor(baseUrl, { username, flushDelay = 2000 }) {
        this.#url = `${String(baseUrl ?? '').replace(/\/$/, '')}/api/v1/public/${encodeURIComponent(username)}/analytics`;
        this.#delay = flushDelay;
        const doc = globalThis.document;
        if (!doc?.addEventListener) return;
        this.#onHide = (event) => {
            if (event.type === 'pagehide' || doc.visibilityState === 'hidden') this.flush(true);
        };
        doc.addEventListener('visibilitychange', this.#onHide);
        globalThis.addEventListener('pagehide', this.#onHide);
    }

    /** Queues an event, with the page, where it came from, its language and the kind of screen. */
    track(key, fields = {}) {
        try {
            if (privacySignal() || typeof key !== 'string' || !KEY.test(key)) return;
            const { location, document: doc, navigator: nav, screen } = globalThis;
            this.#queue.push({
                ...clean({
                    path: location?.pathname, referrer: doc?.referrer, lang: doc?.documentElement?.lang || nav?.language,
                    screen: screenBucket(screen?.width || globalThis.innerWidth), ...fields,
                }), key,
            });
            if (this.#queue.length >= BATCH_MAX) this.flush();
            else this.#timer ??= setTimeout(() => this.flush(), this.#delay);
        } catch { /* never into the page */ }
    }

    /** A `page_view`, with the campaign its address names (utm_source, utm_medium, utm_campaign, utm_content, utm_term). */
    pageView(fields = {}) {
        const query = new URLSearchParams(globalThis.location?.search ?? '');
        this.track('page_view', { ...Object.fromEntries([...query].filter(([name]) => /^utm_(source|medium|campaign|content|term)$/.test(name))), ...fields });
    }

    /** Sends what is queued. `leaving`: with sendBeacon, which outlives the page. */
    flush(leaving = false) {
        clearTimeout(this.#timer);
        this.#timer = null;
        while (this.#queue.length) this.#send(JSON.stringify({ events: this.#queue.splice(0, BATCH_MAX) }), leaving);
    }

    /** Sends what is left and stops listening to the page. */
    destroy() {
        this.flush();
        if (!this.#onHide) return;
        globalThis.document.removeEventListener('visibilitychange', this.#onHide);
        globalThis.removeEventListener('pagehide', this.#onHide);
        this.#onHide = null;
    }

    /** As text and without reading the answer: the browser asks the API nothing first, from whatever domain. */
    #send(body, leaving) {
        try {
            if (leaving && globalThis.navigator?.sendBeacon?.(this.#url, new Blob([body], { type: 'text/plain' }))) return;
            fetch(this.#url, { method: 'POST', mode: 'no-cors', credentials: 'include', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body }).catch(() => {});
        } catch { /* dropped */ }
    }
}
