import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import getUpcomingSessions from '@salesforce/apex/PresenterDashboardController.getUpcomingSessions';

export default class UpcomingSessionsList extends NavigationMixin(LightningElement) {
    sessions = [];
    error;

    @wire(getUpcomingSessions)
    wiredSessions({ error, data }) {
        if (data) {
            // Process data to safely handle optional Venue name
            this.sessions = data.map(session => ({
                ...session,
                Venue__r: session.Venue__r ? session.Venue__r : { Name: '' }
            }));
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.sessions = [];
            console.error('Error fetching upcoming sessions:', error);
        }
    }

    navigateToMySessions() {
        this[NavigationMixin.Navigate]({
            type: 'standard__comm__namedPage',
            attributes: {
                name: 'My_Sessions__c' // ** IMPORTANT: Update this to the API Name of your "My Sessions" page **
            }
        });
    }
}