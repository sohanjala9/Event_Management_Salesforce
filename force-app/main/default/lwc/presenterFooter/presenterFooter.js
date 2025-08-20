import { LightningElement } from 'lwc';
import logo from '@salesforce/resourceUrl/logo'; // Assumes your logo is named 'logo'

export default class PresenterFooter extends LightningElement {
    logoUrl = logo;
}