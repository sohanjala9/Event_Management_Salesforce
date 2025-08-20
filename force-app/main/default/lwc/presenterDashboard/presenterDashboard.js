import { LightningElement, wire } from 'lwc';
import userId from '@salesforce/user/Id';
import getCommunityUserInfo from '@salesforce/apex/CommunityLoginController.getCommunityUserInfo';

export default class PresenterDashboard extends LightningElement {
    userName = 'Presenter';

    @wire(getCommunityUserInfo, { userId: userId })
    wiredUserInfo({ error, data }) {
        if (data) {
            this.userName = data.userFirstName || this.userName;
        } else if (error) {
            console.error('Error fetching user info for dashboard:', error);
        }
    }
}