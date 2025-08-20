import { LightningElement } from 'lwc';
import logo from '@salesforce/resourceUrl/logo';
import isGuest from '@salesforce/user/isGuest';


export default class FancyFooter extends LightningElement {
    isGuestUser = isGuest
    logoUrl = logo;

    get isMember() {
        return !this.isGuestUser;
    }
}