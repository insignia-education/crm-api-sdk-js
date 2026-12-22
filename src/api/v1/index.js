import CrmApi from '../index.js';
import Auth from './Auth.js';
import Broadcasting from './Broadcasting.js';
import Contacts from './Contacts.js';
import Conversations from './Conversations.js';
import Customers from './Customers.js';
import ExtraFields from './ExtraFields.js';
import Files from './Files.js';
import Organizations from './Organizations.js';
import QuickResponses from './QuickResponses.js';
import Tags from './Tags.js';
import CustomerAuth from './CustomerAuth.js';
import Portal from './Portal.js';
import TwoFactor from './TwoFactor.js';
import Users from './Users.js';
import Webauthn from './Webauthn.js';
import Members from './Members.js';
import Domains from './Domains.js';
import BrandKit from './BrandKit.js';
import OrganizationAddresses from './OrganizationAddresses.js';
import Countries from './Countries.js';
import Entities from './Entities.js';
import Reports from './Reports.js';
import AiKeys from './AiKeys.js';
import Assistants from './Assistants.js';
import Automations from './Automations.js';
import Webhooks from './Webhooks.js';
import EmailAccounts from './EmailAccounts.js';
import TelegramBots from './TelegramBots.js';
import TelegramGroups from './TelegramGroups.js';

export default class CrmApiV1 extends CrmApi {

    static _resolve(baseUrl) {
        baseUrl = CrmApi._resolve(baseUrl);
        baseUrl += !/\/v1(\/|$)/.test(baseUrl) ? '/v1' : '';
        return baseUrl;
    }

    constructor(baseUrl = null) {
        let url = CrmApiV1._resolve(baseUrl);
        super(url);

        this.auth = new Auth(this);
        this.customerAuth = new CustomerAuth(this);
        this.portal = new Portal(this);
        this.broadcasting = new Broadcasting(this);
        this.users = new Users(this);
        this.twoFactor = new TwoFactor(this);
        this.webauthn = new Webauthn(this);
        this.contacts = new Contacts(this);
        this.conversations = new Conversations(this);
        this.customers = new Customers(this);
        this.extraFields = new ExtraFields(this);
        this.files = new Files(this);
        this.organizations = new Organizations(this);
        this.quickResponses = new QuickResponses(this);
        this.tags = new Tags(this);
        this.members = new Members(this);
        this.domains = new Domains(this);
        this.brandKit = new BrandKit(this);
        this.organizationAddresses = new OrganizationAddresses(this);
        this.countries = new Countries(this);
        this.entities = new Entities(this);
        this.reports = new Reports(this);
        this.aiKeys = new AiKeys(this);
        this.assistants = new Assistants(this);
        this.automations = new Automations(this);
        this.webhooks = new Webhooks(this);
        this.emailAccounts = new EmailAccounts(this);
        this.telegramBots = new TelegramBots(this);
        this.telegramGroups = new TelegramGroups(this);
    }
}
