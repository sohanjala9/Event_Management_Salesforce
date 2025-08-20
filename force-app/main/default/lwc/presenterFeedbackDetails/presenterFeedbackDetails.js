import { LightningElement, wire, track } from 'lwc';
import getAllMySessions from '@salesforce/apex/PresenterController.getAllMySessions';
import getFeedbackForEvent from '@salesforce/apex/PresenterController.getFeedbackForEvent';

export default class PresenterFeedbackDetails extends LightningElement {
    @track pastEvents = [];
    @track feedbackComments = [];
    selectedEventId;
    selectedEventName;
    isLoading = false;
    error;

    @wire(getAllMySessions)
    wiredSessions({ error, data }) {
        if (data) {
            const currentDate = new Date();
            this.pastEvents = data
                .filter(event => new Date(event.Start_Date__c) < currentDate)
                .map(event => ({ ...event, cardClass: 'event-card' }));
            this.error = undefined;
        } else if (error) {
            this.error = error;
            console.error('Error fetching past events:', error);
        }
    }

    handleEventSelection(event) {
        this.selectedEventId = event.currentTarget.dataset.id;
        this.isLoading = true;

        // Update card styles to show which is active
        this.pastEvents = this.pastEvents.map(evt => ({
            ...evt,
            cardClass: evt.Id === this.selectedEventId ? 'event-card active' : 'event-card'
        }));

        const selected = this.pastEvents.find(evt => evt.Id === this.selectedEventId);
        this.selectedEventName = selected ? selected.Name : '';

        // Imperatively call Apex to get feedback for the selected event
        getFeedbackForEvent({ eventId: this.selectedEventId })
            .then(result => {
                this.feedbackComments = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error;
                this.feedbackComments = [];
                console.error('Error fetching feedback:', error);
            })
            .finally(() => {
                this.isLoading = false;
            });
    }
}