import { LightningElement, wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
import getUserDetails from '@salesforce/apex/UserProfileController.getUserDetails';
import updateUserDetails from '@salesforce/apex/UserProfileController.updateUserDetails';

export default class MyProfileManager extends LightningElement {
    @track userDetails;
    @track initials = '';
    @track isModalOpen = false;
    @track isSaving = false;

    // Properties for the edit form
    firstName = '';
    lastName = '';
    
    _wiredResult; // Property to hold the wired result for refreshApex

    @wire(getUserDetails)
    wiredUserDetails(result) {
        this._wiredResult = result; // Store the provisioned value
        if (result.data) {
            this.userDetails = result.data;
            this.firstName = result.data.firstName;
            this.lastName = result.data.lastName;
            if (result.data.firstName && result.data.lastName) {
                this.initials = (result.data.firstName.charAt(0) + result.data.lastName.charAt(0)).toUpperCase();
            }
        } else if (result.error) {
            console.error('Error fetching user details:', result.error);
        }
    }

    openModal() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    handleInputChange(event) {
        if (event.target.label === 'First Name') {
            this.firstName = event.target.value;
        } else if (event.target.label === 'Last Name') {
            this.lastName = event.target.value;
        }
    }

    handleSave() {
        this.isSaving = true;
        updateUserDetails({ firstName: this.firstName, lastName: this.lastName })
            .then(() => {
                this.showToast('Success', 'Your profile has been updated.', 'success');
                this.closeModal();
                return refreshApex(this._wiredResult); // Refresh the user data
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            })
            .finally(() => {
                this.isSaving = false;
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}