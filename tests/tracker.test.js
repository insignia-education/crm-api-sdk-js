import { jest } from '@jest/globals';
import { Tracker, screenBucket } from '../src/tracker.js';

const URL_ = 'https://api.test/api/v1/public/my%20shop/analytics';
let listeners;
const set = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
const sent = () => fetch.mock.calls.flatMap(([, options]) => JSON.parse(options.body).events);
const tracker = () => new Tracker('https://api.test/', { username: 'my shop' });

beforeEach(() => {
    jest.useFakeTimers();
    listeners = {};
    const listen = (type, run) => { listeners[type] = run; };
    const forget = (type) => { delete listeners[type]; };
    set('document', { referrer: 'https://google.com/', documentElement: { lang: 'es' }, visibilityState: 'visible', addEventListener: listen, removeEventListener: forget });
    set('addEventListener', listen);
    set('removeEventListener', forget);
    set('location', { pathname: '/es/p/oferta', search: '?utm_source=ig&utm_campaign=verano&secret=1' });
    set('screen', { width: 390 });
    set('navigator', { language: 'en', sendBeacon: jest.fn(() => true) });
    set('fetch', jest.fn(() => Promise.resolve({})));
});
afterEach(() => jest.useRealTimers());

test('sends a batch a moment later, as text, with the session', () => {
    const it = tracker();
    it.pageView();
    it.track('buy', { plan: 'pro', price: 3, empty: '', nothing: null, list: [1], 'bad name': 1 });
    expect(fetch).not.toHaveBeenCalled();
    jest.advanceTimersByTime(2000);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0]).toEqual([URL_, expect.objectContaining({ method: 'POST', mode: 'no-cors', credentials: 'include', keepalive: true, headers: { 'Content-Type': 'text/plain' } })]);
    const page = { path: '/es/p/oferta', referrer: 'https://google.com/', lang: 'es', screen: 'mobile' };
    expect(sent()).toEqual([{ key: 'page_view', ...page, utm_source: 'ig', utm_campaign: 'verano' }, { key: 'buy', ...page, plan: 'pro', price: 3 }]);
});

test('sends at once with 20 events, and keeps to 25 properties of 255 characters', () => {
    const it = tracker();
    const many = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`p${i}`, 'x'.repeat(300)]));
    for (let i = 0; i < 20; i++) it.track('x', many);
    expect(fetch).toHaveBeenCalledTimes(1);
    const { key, ...fields } = sent()[0];
    expect([key, Object.keys(fields).length, fields.p0.length]).toEqual(['x', 25, 255]);
});

test('sends what is left when the page is hidden or closed', () => {
    const it = tracker();
    it.track('a');
    listeners.visibilitychange({ type: 'visibilitychange' });
    expect(navigator.sendBeacon).not.toHaveBeenCalled();
    listeners.pagehide({ type: 'pagehide' });
    expect(navigator.sendBeacon).toHaveBeenCalledWith(URL_, expect.any(Blob));
    navigator.sendBeacon.mockReturnValue(false);
    it.track('b');
    document.visibilityState = 'hidden';
    listeners.visibilitychange({ type: 'visibilitychange' });
    expect(sent().map(({ key }) => key)).toEqual(['b']);
    it.track('c');
    it.destroy();
    it.destroy();
    expect(sent().map(({ key }) => key)).toEqual(['b', 'c']);
    expect(listeners).toEqual({});
});

test('sends nothing to who asks not to be tracked, and never throws', () => {
    const it = tracker();
    navigator.doNotTrack = '1';
    it.pageView();
    navigator.doNotTrack = '0';
    navigator.globalPrivacyControl = true;
    it.pageView();
    navigator.globalPrivacyControl = false;
    it.track('with space');
    it.track(null);
    it.track('x', null);
    fetch.mockImplementation(() => { throw new Error('offline'); });
    it.track('y');
    it.flush();
    fetch.mockImplementation(() => Promise.reject(new Error('offline')));
    it.track('z');
    it.flush();
    expect(sent().map(({ key }) => key)).toEqual(['x', 'y', 'z']);
});

test('works without a page', () => {
    set('document', undefined);
    set('location', undefined);
    const it = tracker();
    it.pageView();
    it.destroy();
    expect(sent()[0].key).toBe('page_view');
});

test('tells the kind of screen only', () => {
    expect([0, NaN, 767, 768, 1024].map(screenBucket)).toEqual([undefined, undefined, 'mobile', 'tablet', 'desktop']);
});
