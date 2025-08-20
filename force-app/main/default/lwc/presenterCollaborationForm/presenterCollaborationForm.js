import { LightningElement, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getCurrentUserContactId from '@salesforce/apex/PresenterController.getCurrentUserContactId'; // We can reuse this method

export default class PresenterCollaborationForm extends LightningElement {
    contactId;
    showSuccessMessage = false;

    // Get the Contact ID of the logged-in user to stamp on the record
    @wire(getCurrentUserContactId)
    wiredContactId({ error, data }) {
        if (data) {
            this.contactId = data;
        } else if (error) {
            console.error('Error fetching contact ID for collaboration form:', error);
        }
    }

    handleSuccess(event) {
        this.showSuccessMessage = true;
        const toastEvent = new ShowToastEvent({
            title: "Success",
            message: "Collaboration Request created successfully!",
            variant: "success"
        });
        this.dispatchEvent(toastEvent);
    }
}