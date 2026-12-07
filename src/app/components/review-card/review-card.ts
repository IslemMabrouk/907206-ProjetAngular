import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-review-card',
  styleUrl: './review-card.css',
  templateUrl: './review-card.html',
})
export class ReviewCard {

  @Input()reviewInput:any;
  @Output() deleteReviewcard = new EventEmitter;


  deleteReview(id:any){
    this.deleteReviewcard.emit(id);
  }
}
