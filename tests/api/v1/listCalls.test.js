import { execFileSync } from 'child_process';

// scripts/list-calls.mjs is what the API's CI reads: it must see every method.
test('lists a call for every method', () => {
    const { calls, silent } = JSON.parse(execFileSync(process.execPath, ['scripts/list-calls.mjs'], { encoding: 'utf8', maxBuffer: 2 ** 24 }));

    expect(silent).toEqual([]);
    expect(calls).toEqual(expect.arrayContaining([
        { method: 'POST', path: 'api/v1/organizations/{arg}/conversations/{arg}/duplicate', from: 'conversations.reopen' },
        { method: 'POST', path: 'api/v1/me/driver/deliveries/{arg}/picked-up', from: 'driver.deliveryStep' },
        { method: 'GET', path: 'api/v1/me/offers/{arg}/documents/{arg}/pdf', from: 'jobOffers.documentPdfUrl' },
    ]));
    expect(calls.filter(({ path }) => !path.startsWith('api/v1/') || /undefined|\[object/.test(path))).toEqual([]);
});
