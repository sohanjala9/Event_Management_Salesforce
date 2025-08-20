import { LightningElement, track, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
import userId from '@salesforce/user/Id';
import getCurrentUserContactId from '@salesforce/apex/EventController.getCurrentUserContactId';
// UPDATED: Import the new Apex method
import getFeedbackData from '@salesforce/apex/FeedbackController.getFeedbackData';
import submitFeedback from '@salesforce/apex/FeedbackController.submitFeedback';
 
export default class FeedbackPage extends LightningElement {
    // UPDATED: Properties to hold the two separate lists
    @track eventsForFeedback = [];
    @track submittedFeedbacks = [];
   
    @track error;
    @track isLoading = true;
    @track contactId;
   
    wiredFeedbackResult; // To use with refreshApex
 
    // Modal and Form properties
    @track isModalOpen = false;
    @track selectedEvent = {};
    @track rating = 0;
    @track comments = '';
    @track isSubmitting = false;
    @track isSuccess = false;
 
    @wire(getCurrentUserContactId, { userId: userId })
    wiredContactId({ error, data }) {
        if (data) {
            this.contactId = data;
        } else if (error) {
            this.error = 'Could not retrieve your user information.';
        }
    }
 
    // UPDATED: Wire the new Apex method and handle the new data structure
    @wire(getFeedbackData, { contactId: '$contactId' })
    wiredFeedback(result) {
        this.wiredFeedbackResult = result;
        this.isLoading = false;
        if (result.data) {
            this.eventsForFeedback = result.data.eventsToReview.length > 0 ? result.data.eventsToReview : null;
            this.submittedFeedbacks = result.data.submittedFeedbacks.length > 0 ? result.data.submittedFeedbacks : null;
            this.error = undefined;
        } else if (result.error) {
            this.error = result.error;
            this.eventsForFeedback = null;
            this.submittedFeedbacks = null;
        }
    }
 
    // NEW: Getter to determine if there's any content to show on the page
    get hasContent() {
        return this.eventsForFeedback || this.submittedFeedbacks;
    }
 
    handleProvideFeedback(event) {
        const eventId = event.target.dataset.id;
        // Use the correct list to find the selected event
        this.selectedEvent = this.eventsForFeedback.find(e => e.eventId === eventId);
        this.isModalOpen = true;
    }
 
    closeModal() {
        this.isModalOpen = false;
        this.isSuccess = false;
        this.rating = 0;
        this.comments = '';
        this.error = '';
    }
 
    handleRatingChange(event) {
        this.rating = event.detail;
    }
 
    handleCommentsChange(event) {
        this.comments = event.target.value;
    }
 
    handleSubmitFeedback() {
        if (!this.rating || this.rating === 0) {
            this.error = 'Please provide a rating by selecting a star.';
            return;
        }
        this.isSubmitting = true;
        this.error = '';
 
        submitFeedback({
            eventId: this.selectedEvent.eventId,
            contactId: this.contactId,
            rating: this.rating.toString(),
            comments: this.comments
        })
        .then(() => {
            this.isSuccess = true;
            // Refresh the data to move the event from one list to the other
            return refreshApex(this.wiredFeedbackResult);
        })
        .catch(error => {
            this.error = error.body.message;
        })
        .finally(() => {
            this.isSubmitting = false;
        });
    }
}