import { LightningElement } from 'lwc';
// Import your static resource for the registration banner
import registrationBannerResource from '@salesforce/resourceUrl/registration_banner';

export default class RegistrationBanner extends LightningElement {
    // Expose the static resource URL to the template
    bannerUrl = registrationBannerResource;
}