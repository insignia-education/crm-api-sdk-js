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
    }
}
