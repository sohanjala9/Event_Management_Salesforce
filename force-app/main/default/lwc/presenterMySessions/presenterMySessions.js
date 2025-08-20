import { LightningElement, wire, track } from 'lwc';
import getAllMySessions from '@salesforce/apex/PresenterController.getAllMySessions';

export default class PresenterMySessionsV2 extends LightningElement {
    @track upcomingSessions = [];
    @track pastSessions = [];
    @track activeFilter = 'Upcoming'; // Default to show upcoming
    error;

    @wire(getAllMySessions)
    wiredSessions({ error, data }) {
        if (data) {
            const currentDate = new Date();
            this.upcomingSessions = data
                .filter(event => new Date(event.Start_Date__c) >= currentDate)
                .map(session => ({
                    ...session,
                    Venue__r: session.Venue__r ? session.Venue__r : { Name: '' }
                }));

            this.pastSessions = data.filter(event => new Date(event.Start_Date__c) < currentDate);
            this.error = undefined;
        } else if (error) {
            this.error = error;
            console.error('Error fetching sessions:', error);
        }
    }

    get isUpcomingActive() {
        return this.activeFilter === 'Upcoming';
    }

    get isPastActive() {
        return this.activeFilter === 'Past';
    }

    get upcomingButtonClass() {
        return this.isUpcomingActive ? 'slds-button slds-button_brand' : 'slds-button slds-button_neutral';
    }

    get pastButtonClass() {
        return this.isPastActive ? 'slds-button slds-button_brand' : 'slds-button slds-button_neutral';
    }

    showUpcoming() {
        this.activeFilter = 'Upcoming';
    }

    showPast() {
        this.activeFilter = 'Past';
    }
}