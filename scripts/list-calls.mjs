/**
 * Prints, as JSON, every verb and path the SDK can call: each method of each resource is called against a fake fetch.
 * The API's CI compares the list with its routes. Needs no dependencies: node scripts/list-calls.mjs
 *
 * Every argument is a placeholder, `{arg}` in the printed path. Where an argument is a word of the address itself
 * rather than an id, put the words in SAMPLES. `silent` lists the methods that made no call and gave no address.
 */
import CrmApiV1 from '../src/api/v1/index.js';

const PLACEHOLDER = '{arg}';
const each = (position, words) => words.map((word) => Array.from({ length: 8 }, (_, i) => (i === position ? word : PLACEHOLDER)));
/** method → the argument lists to call it with, when a placeholder would not make a real address. */
const SAMPLES = {
    'adminDiscounts.list': each(0, ['coupons', 'offers']),
    'adminDiscounts.get': each(0, ['coupons', 'offers']),
    'adminDiscounts.create': each(0, ['coupons', 'offers']),
    'adminDiscounts.edit': each(0, ['coupons', 'offers']),
    'adminDiscounts.delete': each(0, ['coupons', 'offers']),
    'driver.deliveryStep': each(1, ['picked-up', 'nearby']),
    'portal.deleteAsset': each(0, ['whatsapp', 'facebook', 'instagram', 'telegram', 'email']),
    'reports.csv': each(1, ['new-leads', 'funnel', 'sales', 'response-time', 'tasks', 'forecast']),
};
const calls = [];
const silent = [];
let made = 0;

const api = new CrmApiV1('http://sdk.invalid');
let current = '';
const record = (method, address) => {
    made++;
    const path = decodeURIComponent(new URL(address, 'http://sdk.invalid').pathname).replace(/^\//, '');
    calls.push({ method, path, from: current });
};
api.configure({
    fetch: async (url, options) => {
        record(options.method, url);
        return new Response('{}');
    },
});
// Links are addresses the browser opens, so they are GETs.
const url = api.url.bind(api);
api.url = (path, params) => {
    const address = url(path, params);
    record('GET', address);
    return address;
};

for (const [resource, instance] of Object.entries(api).filter(([, value]) => typeof value === 'object')) {
    for (const name of Object.getOwnPropertyNames(Object.getPrototypeOf(instance))) {
        if (name === 'constructor' || typeof instance[name] !== 'function') continue;

        current = `${resource}.${name}`;
        for (const args of SAMPLES[current] ?? [Array(8).fill(PLACEHOLDER)]) {
            const before = made;
            const result = await instance[name](...args);
            // A method that only builds a path, for download() or url() to use.
            if (made === before && typeof result === 'string' && result.startsWith('/')) {
                record('GET', `${api.baseUrl}${result}`);
            }
            if (made === before) silent.push(current);
        }
    }
}

process.stdout.write(`${JSON.stringify({ calls, silent }, null, 1)}\n`);
