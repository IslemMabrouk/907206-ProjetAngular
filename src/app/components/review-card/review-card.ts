import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-review-card',
  styleUrl: './review-card.css',
  templateUrl: './review-card.html',
})
export class ReviewCard {

  @Input()reviewInput:any;
}
