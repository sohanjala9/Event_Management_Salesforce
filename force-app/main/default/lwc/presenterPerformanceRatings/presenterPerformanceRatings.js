import { LightningElement, wire, track } from 'lwc';
import getFilteredPerformanceRatings from '@salesforce/apex/PresenterController.getFilteredPerformanceRatings';
import getEventTypePicklistValues from '@salesforce/apex/PresenterController.getEventTypePicklistValues';

export default class PresenterPerformanceRatings extends LightningElement {
    @track events = [];
    @track error;
    @track isLoading = true;

    // Filter properties
    startDate;
    endDate;
    eventType = '';
    sortBy = 'Start_Date__c DESC';

    eventTypeOptions = [{ label: 'All Types', value: '' }];
    sortOptions = [
        { label: 'Most Recent', value: 'Start_Date__c DESC' },
        { label: 'Highest Rated', value: 'Average_Rating__c DESC NULLS LAST' },
        { label: 'Most Reviewed', value: 'Number_of_Ratings__c DESC NULLS LAST' }
    ];

    // Wire to get Event Type picklist values for the filter
    @wire(getEventTypePicklistValues)
    wiredEventTypes({ error, data }) {
        if (data) {
            this.eventTypeOptions = [{ label: 'All Types', value: '' }, ...data];
        } else if (error) {
            console.error('Error fetching event types:', error);
        }
    }

    // Load initial data when the component is connected
    connectedCallback() {
        this.loadEvents();
    }

    handleFilterChange(event) {
        const field = event.target.label;
        if (field === 'Start Date') {
            this.startDate = event.target.value;
        } else if (field === 'End Date') {
            this.endDate = event.target.value;
        } else if (field === 'Event Type') {
            this.eventType = event.target.value;
        } else if (field === 'Sort By') {
            this.sortBy = event.target.value;
        }
        // Debounce or add an "Apply" button for better performance on large data sets
        // For simplicity, we'll refetch on every change here.
        this.loadEvents();
    }

    loadEvents() {
        this.isLoading = true;
        getFilteredPerformanceRatings({
            startDate: this.startDate,
            endDate: this.endDate,
            eventType: this.eventType,
            sortBy: this.sortBy
        })
        .then(result => {
            this.events = result.map(event => ({
                ...event,
                formattedRating: event.Average_Rating__c ? event.Average_Rating__c.toFixed(1) : null
            }));
            this.error = undefined;
        })
        .catch(error => {
            this.error = error;
            this.events = [];
            console.error('Error loading events:', error);
        })
        .finally(() => {
            this.isLoading = false;
        });
    }
}