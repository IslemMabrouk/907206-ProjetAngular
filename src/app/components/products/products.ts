import { Component } from '@angular/core';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  products:any[]=[];

  ngOnInit(){
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    console.log(this.products);
  }
}
