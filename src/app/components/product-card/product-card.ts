import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [TitleCasePipe, CurrencyPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

 @Input() obj:any;
 @Output() deleteProd = new EventEmitter;


 delete(id:any){
  this.deleteProd.emit(id);
 }

}
