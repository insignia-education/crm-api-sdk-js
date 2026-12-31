# @insignia-education/crm-api-sdk-js

JavaScript SDK for the Insignia Education CRM API.

Requires Node 20 or later when used outside the browser.

## Installation

```bash
npm install @insignia-education/crm-api-sdk-js
```

## Configuration

### Environment variable (recommended)

Set `CRM_API_BASE_URL` in your environment and construct with no arguments:

```bash
export CRM_API_BASE_URL=https://your-instance.com
```

```js
import Crm from '@insignia-education/crm-api-sdk-js/src/index.js';

const sdk = new Crm(); // uses CRM_API_BASE_URL or defaults to a placeholder URL
```

### Explicit base URL

```js
const sdk = new Crm('https://your-instance.com');
```

**URL resolution priority:** explicit `baseUrl` → `CRM_API_BASE_URL` → placeholder default.

## Session management

`crm-api` issues its JWT as an httpOnly `token` cookie (`Set-Cookie`, not the response body) — every
request goes out with `credentials: 'include'`, so in the browser the cookie is attached and read
automatically; you never touch it directly.

In Node (no native cookie jar on `fetch`), the client captures `Set-Cookie` from each response into
an in-memory map and replays it as a `Cookie:` header on subsequent requests — this happens
automatically too, but `getCookie(name)`/`setCookie(name, value)` are available to persist or
rehydrate a session's cookie between runs (e.g. a test suite or script):

```js
sdk.getCookie('token');
sdk.setCookie('token', 'value-captured-earlier');
```

## Usage

```js
import CrmApiV1 from '@insignia-education/crm-api-sdk-js/api/v1';

const api = new CrmApiV1('http://localhost:8002');
```

---

## Authentication

```js
// Check if email belongs to an existing user or a new registration
await api.auth.loginOrRegister('user@example.com'); // 'login' | 'register'

// Register a new user
await api.auth.register({
    email: 'user@example.com',
    username: 'someuser',
    name: 'Some User',
    password: 'secret',
    password_confirmation: 'secret',
});

// Login — sets the httpOnly session cookie, no token in the response
await api.auth.login({ email: 'user@example.com', password: 'secret' });

// Login with Google
await api.auth.googleLogin({ credential: 'google-id-token' });

// Refresh the session cookie
await api.auth.refresh();

// Get authenticated user
await api.auth.user();

// Email a code to the signed-in user, then confirm it
await api.auth.requestEmailCode(); // { already_verified: false }
await api.auth.confirmEmailCode({ code: '123456' });

// Logout — clears the session cookie server-side
await api.auth.logout();

// Facebook sign-in, password reset, passkey sign-in
await api.auth.facebookLogin({ access_token: 'facebook-access-token' });
await api.auth.forgotPassword({ email: 'user@example.com' });
await api.auth.resetPassword({ token: 'emailed-token', password: 'secret', password_confirmation: 'secret' });
const options = await api.auth.webauthnLoginOptions();
await api.auth.webauthnLogin({ credential }); // the browser's answer to those options

// Invited customers
await api.auth.registerCustomerCheck({ organization_id: 1, customer_id: 2, code: 'ABC123' });
await api.auth.registerCustomer(data);       // also loginCustomer(data), registerCustomerGoogle(data)

// Connecting a signed-in account to a chat contact: send the code from that chat, then ask how it stands
const request = await api.auth.connectCustomer({ organization_id: 1, customer_id: 2, code: 'link-code' });
await api.auth.connectCustomerStatus(request.id); // { status: 'pending' }
await api.customerAuth.undoConnect({ token: 'from-the-undo-link' });
await api.contacts.undoConnect(1, 2);             // the same, by the organization's staff

// Sign-in with an emailed link
await api.customerAuth.requestLoginLink({ email: 'user@example.com' });
await api.customerAuth.consumeLoginLink({ token: 'emailed-token' });
```

---

## Resources

Besides `auth` and `customerAuth`: `users`, `twoFactor`, `webauthn` (passkey management),
`organizations` (mine, search) and `broadcasting.auth()` for private live-update channels.

```js
// Chats
await api.conversations.mine(organizationId, { page: 1 });
await api.conversations.sendMessage(organizationId, conversationId, { message: 'Hello' }); // or a FormData

// Contacts, and what the organization records about them
await api.contacts.list(organizationId, { search: 'ann' });
await api.contacts.duplicates(organizationId); // also merge, merges, undoMerge
await api.tags.list(organizationId);
await api.quickResponses.list(organizationId);
await api.extraFields.list(organizationId);
await api.customers.setExtraField(customerId, fieldId, { value: 'answer' });

// Files
await api.files.upload(formData);
await api.files.list({ organization_id: organizationId, directory: '/' });

// Settings of an organization
await api.organizations.edit(organizationId, { name: 'Acme' });
await api.members.list(organizationId);
await api.webhooks.create(organizationId, { url: 'https://example.com/hook', events: ['message.received'] });
// Also: domains, brandKit, organizationAddresses, countries, entities, reports, aiKeys, assistants,
// automations, emailAccounts, telegramBots, telegramGroups

// Sales pipelines and leads
await api.pipelines.list(organizationId);
await api.leads.list(organizationId, { status: 'open' });
await api.leads.move(organizationId, leadId, { stage_id: stageId });
// Also: lostReasons, leads.channels and leads.setChannels

// The board, changes to several leads at once, and what the member has waiting
const board = await api.leads.board(organizationId, { pipeline_id: pipelineId });
await api.leads.bulk(organizationId, { lead_ids: [1, 2], action: 'owner', user_id: userId });
const summary = await api.workSummary.get(organizationId);
// Also: workSummary.setDigest

// History of a contact or a lead, a page at a time
const page = await api.contacts.timeline(organizationId, customerId);
await api.leads.timeline(organizationId, leadId, { cursor: page.next_cursor });

// Saved contact filters, and the points leads get
const rules = { match: 'all', conditions: [{ field: 'tag', operator: 'has', value: tagId }] };
const { count } = await api.segments.count(organizationId, { rules });
const segment = await api.segments.create(organizationId, { name: 'Returning', rules });
await api.contacts.list(organizationId, { segment_id: segment.id }); // or { rules }
await api.scoreRules.create(organizationId, { name: 'Asks the price', event: 'message_received', conditions: { contains: 'price' }, points: 10 });
await api.leads.list(organizationId, { sort: 'score', hot: 1 });
// Also: segments.list, get, edit, delete and scoreRules.list, edit, delete

// Automations on leads, bookings, tickets, tags, tasks and dates
const automation = await api.automations.create(organizationId, { title: 'Welcome', trigger: 'lead_created', actions: [{ type: 'add_note', payload: { text: 'New' } }] });
await api.automations.test(organizationId, automation.id, { lead_id: leadId }); // what it would do
await api.optOuts.create(organizationId, { customer_id: customerId, channel: 'all', reason: 'asked' });
await api.messagingSettings.save(organizationId, { quiet_start: '20:00', quiet_end: '08:00' });
// Also: automations.list, edit, delete, runs; optOuts.list, delete, tagged, convertTagged; messagingSettings.get

// Push notifications of the signed-in person
const { public_key } = await api.myNotifications.subscriptions(); // null where push is not set up
await api.myNotifications.subscribe({ ...subscription.toJSON(), device: 'Android phone' });
await api.myNotifications.saveSettings({ events: { ticket: false }, quiet_hours: { from: '22:00', to: '07:00', timezone: 'America/Montevideo' } });
// Also: myNotifications.unsubscribe(endpoint), settings

// Staff notes
await api.notes.create(organizationId, { text: 'Prefers mornings', customer_id: customerId });
// Also: notes.list, edit, delete, pin and unpin

// Tasks
await api.tasks.create(organizationId, { title: 'Call back', due_at: '2027-01-05T10:00' });
await api.tasks.complete(organizationId, taskId, { result: 'Done' });
// Also: tasks.list, get, edit, delete, reopen and the task types

// Companies and their contacts
await api.companies.list(organizationId, { search: 'acme' });
await api.companies.setCustomer(organizationId, companyId, customerId, { position: 'Buyer', is_main: true });
// Also: companies.get, create, edit, delete, removeCustomer, extra fields and tags

// Extra fields of contacts, leads or companies, and a lead's answers and tags
await api.extraFields.list(organizationId, { applies_to: 'lead' });
await api.leads.setExtraField(organizationId, leadId, fieldId, { value: optionId });
await api.leads.addTag(organizationId, leadId, tagId);

// Sales reports, and each of them as a CSV Blob
const report = await api.reports.newLeads(organizationId, { from, to, user_id: userId });
const file = await api.reports.csv(organizationId, 'new-leads', { from, to, lang: 'en' });
// Also: reports.funnel, sales, responseTime and tasks

// Importing from another CRM
const source = await api.importSources.create(organizationId, { type: 'kommo', account, token });
await api.importSources.test(organizationId, source.id);
await api.importSources.start(organizationId, source.id, { mode: 'fetch' });
// Also: runs, mapping and setMapping, issues, report, cutover, totals and origin

// Connected channels, publishing, ads and Google
await api.whatsapp.list(organizationId);
await api.posts.create(organizationId, data);
await api.ads.insights(organizationId, accountId, { breakdowns: ['age'] });
// Also: facebookPages, instagramAccounts, threadsAccounts, social, stickers, metaCatalog, youtube,
// seo, google, places, conversions

// The calendar, and the member's own connected accounts
await api.events.list(organizationId, { from, to });
await api.myConnectors.list(organizationId);

// The signed-in customer's own area
await api.portal.extraFields();

// A person's profile and records
await api.profile.workExperiences();
await api.portal.addresses();
await api.medicalRecords.list(organizationId, customerId);
// Also: profileAccess, skills, customerDocuments, customerAddresses, medicalDocuments, medicalAccess

// Marketplace, billing, deliveries and drivers
await api.marketplace.listings({ q: 'chair' });
await api.organizationMarketplace.orders(organizationId);
await api.billing.createStripeCheckout(organizationId, data);
const photo = await api.download(api.driver.documentPath(documentId), { cache: 'no-store' });
// Also: pricing, employeePaymentMethods, deliveries, myAddresses, staffDrivers, staffPay

// Buying without an account; the order's private token is the only key
const order = await api.guestOrders.checkout(data);
await api.guestOrders.get(token);
// Also: guestOrders.uploadProof, createPaypalOrder, capturePaypalOrder and organizations.publicProfile

// The render worker: no user, only its own header
const worker = new CrmApiV1(url).configure({ credentials: 'omit', headers: { 'X-Render-Secret': secret } });
const job = await worker.internalRenders.claim();
// Also: internalRenders.progress, complete and fail

// Jobs and hiring
await api.jobs.list({ q: 'developer' });
await api.organizationJobs.applications(organizationId, jobId);
// Also: jobOffers, interviewQuizzes, jobQuizzes, hiringDocuments, candidateDocuments, languages
```

New methods land here in the same task their matching `crm-api` route goes live (see `AGENTS.md`).

---

## Request options

`configure()` changes how a client makes its requests and returns the client. Only the options
given are changed.

```js
const api = new CrmApiV1('https://your-instance.com').configure({
    credentials: 'omit',              // default 'include'; 'omit' sends and stores no cookies
    headers: { 'X-Name': 'value' },   // added to every request, winning over the client's own
    fetch: customFetch,               // used instead of the global fetch
    onError: (error, path) => {       // called before a failed request rejects
        // A 401 from /auth/ can just be a wrong password, not an ended session.
        if (error.status === 401 && !path.startsWith('/auth/')) signOut();
    },
});
```

`path` is relative to `/api/v1` and has no query string. `onError` is also called when the request
never gets an answer, where `error.status` is undefined.

---

## Files and addresses

Both take a path relative to `/api/v1`, starting with `/`.

```js
const blob = await api.download('/path/to/file');          // the file, as a Blob
const address = api.url('/path/to/page', { page: 2 });     // the full URL, nothing is requested
```

---

## Error handling

All methods return promises and throw on any non-2xx response, with these attached:

- `status`: the HTTP code.
- `data`: the raw API error body.
- `serverMessage`: the API's own message, or `null`.
- `reasons`: what to fix, field by field, as a list of strings (empty when there are none).

```js
try {
    const user = await api.auth.user();
    console.log(user);
} catch (err) {
    console.error(err.status, err.serverMessage, err.reasons);
}
```

---

## Broadcasts, files, web forms and web chat

`broadcasts`, `exports`, `forms`, `webchats` and `leadSources` manage them; `importSources.upload` and
`importSources.columns` import a CSV file; `webhooks.deliveries` and `webhooks.resend` show and repeat what was sent.
`publicForms` and `publicWebchat` are what a visitor uses, without a session; a chat visitor's token is passed to each
`publicWebchat` call and sent in a header.

---

## Other sites

`clientSites` is the list of domains an organization works with Zaarpa from; `connectApps` sets up "Sign in with Zaarpa" on
them and `connect` is the signed-in person's side of it; `chatEmbed` puts the team's chats in them.

---

## Pages and posts

`site` writes an organization's pages, posts and landing pages, their categories and settings, and publishes them.
`publicSite` is what a visitor reads, without a session. `myComments` is what a signed-in person writes under a post. `alerts` are the bars an organization shows on its site and in the dashboard. `adminSite` takes a page down, restores it and lists what is down.

## Quotes, payments, invoices, goals and calls

`partners` is whoever sells Zaarpa to their own organizations: their team, usage, account and bills, which
`publicPartnerBills` shows and pays by a private link without a session. `adminDiscounts` manages
coupons and offers (administrators only). `billing` sells seats and storage by the month:
`quoteSubscription`, `checkoutSubscription`, then `approveSubscription` when the buyer is back. `quotePayment` prices
credit packs with the offers that apply by themselves and the coupons, before `createPaypalOrder` or
`createStripeCheckout`; both answer `status: "paid"` and nothing to pay when the total is 0.

`quotes` writes and sends quotes, records receipts and checks online payments; `invoices` sets up the invoicing
provider and issues invoices; `salesGoals` and `calls` are the monthly goals and the call log;
`importedConversations` reads chat history brought from another CRM, and `companies.duplicates`, `merge`, `merges` and
`undoMerge` join companies. `publicQuotes` is what a customer does with a quote's private link, without a session.

## Phone calls and SMS

`phoneAccounts`, `phoneNumbers` and `voiceAgents` set up an organization's Twilio and ElevenLabs accounts, numbers and
agents. `calls` also places, transfers and ends calls and reads recordings and transcripts; `callConsents` records who
agreed to be called; `whatsappCalls` is calling on WhatsApp numbers; `sms` opens text chats, whose messages are sent
with `conversations`.

## Sales forecast and email campaigns

`reports.forecast` and `reports.forecastHistory` read the forecast, `reports.csv(id, 'forecast', ...)` downloads it,
and `pipelines.stageProbabilities` suggests each stage's chance. `emailMarketing`, `sendingDomains`,
`emailTemplates` and `emailConsents` set up campaigns, which are sent with `broadcasts` on channel `email`.

## Personal data

`privacyRequests` previews, asks for and downloads a contact's export, or asks for its deletion. `myData` is what the
signed-in person sees of what organizations hold about them, and their say on marketing emails.

## Running tests

```bash
npm run test:unit   # no backend needed
npm test            # also the integration tests: against beta, or CRM_API_BASE_URL (they register users)
```

## License

MIT
