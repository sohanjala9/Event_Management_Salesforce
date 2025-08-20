import { LightningElement, wire } from 'lwc';
import getKeyMetrics from '@salesforce/apex/PresenterDashboardController.getKeyMetrics';

export default class KeyMetrics extends LightningElement {
    metrics;
    error;

    @wire(getKeyMetrics)
    wiredMetrics({ error, data }) {
        if (data) {
            this.metrics = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.metrics = undefined;
            console.error('Error fetching key metrics:', error);
        }
    }

    get formattedRating() {
        if (this.metrics && this.metrics.overallRating) {
            return this.metrics.overallRating.toFixed(1);
        }
        return 'N/A';
    }
}