import { LightningElement, wire } from 'lwc';
import getCurrentUserRole from '@salesforce/apex/CommunityUserController.getCurrentUserRole';

export default class MainHomepage extends LightningElement {
    userRole = '';
    error;

    @wire(getCurrentUserRole)
    wiredUserRole({ error, data }) {
        if (data) {
            this.userRole = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            console.error('Error fetching user role:', error);
        }
    }

    get isSpeaker() {
        // Use toLowerCase() for a case-insensitive check
        return this.userRole?.toLowerCase() === 'speaker';
    }

    get isAttendeeOrGuest() {
        const role = this.userRole?.toLowerCase();
        // Show this UI for attendees, guests, or if the role isn't defined yet
        return role === 'attendee' || role === 'guest' || !role;
    }
}