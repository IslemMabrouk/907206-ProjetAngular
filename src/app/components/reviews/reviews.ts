import { Component } from '@angular/core';
import { ReviewCard } from '../review-card/review-card';
import { Review } from '../../interfaces/review';

@Component({
  imports: [ReviewCard],
  selector: 'app-reviews',
  styleUrl: './reviews.css',
  templateUrl: './reviews.html',
})
export class Reviews {

  reviewsTab:Review[] = [
    {userName:"Randy", review:"Le tissu est agréable !", date:"25/10/2026"},
    {userName:"Marrion", review:"Je recommande !", date:"01/11/2026"},
    {userName:"Rhiannone", review:"Trés bonne qualité !", date:"01/03/2026"},
  ]

  onDeleteReview(id:any){
    alert("Review Card deleted with success! : " + id)
  }
}
