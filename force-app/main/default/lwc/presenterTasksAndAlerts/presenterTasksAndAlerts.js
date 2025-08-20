import { LightningElement, wire } from 'lwc';
import getTasksAndAlerts from '@salesforce/apex/PresenterDashboardController.getTasksAndAlerts';

export default class PresenterTasksAndAlerts extends LightningElement {
    tasks = [];
    error;

    @wire(getTasksAndAlerts)
    wiredTasks({ error, data }) {
        if (data) {
            this.tasks = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.tasks = [];
            console.error('Error fetching tasks and alerts:', error);
        }
    }
}