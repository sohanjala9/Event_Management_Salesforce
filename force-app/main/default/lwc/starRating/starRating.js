import { LightningElement, api, track } from 'lwc';
 
export default class StarRating extends LightningElement {
    @api readOnly = false;
    @api
    get rating() {
        return this._rating;
    }
    set rating(value) {
        this._rating = value;
        this.renderStars();
    }
 
    @track stars = [];
    _rating;
 
    get starContainerClass() {
        return `star-icon ${this.readOnly ? 'read-only' : ''}`;
    }
 
    connectedCallback() {
        this.renderStars();
    }
 
    renderStars() {
        const starList = [];
        for (let i = 1; i <= 5; i++) {
            const isSelected = i <= this.rating;
            starList.push({
                index: i,
                // Use the solid 'favorite' icon for all stars
                iconName: 'utility:favorite',
                variant: isSelected ? 'warning' : 'default', // 'warning' makes it gold
                iconClass: isSelected ? '' : 'unselected-star' // Class to make default grey
            });
        }
        this.stars = starList;
    }
 
    handleStarClick(event) {
        if (this.readOnly) {
            return;
        }
        const selectedRating = event.currentTarget.dataset.index;
        this.rating = parseInt(selectedRating, 10);
 
        const ratingChangeEvent = new CustomEvent('ratingchange', {
            detail: this.rating
        });
        this.dispatchEvent(ratingChangeEvent);
    }
}
 