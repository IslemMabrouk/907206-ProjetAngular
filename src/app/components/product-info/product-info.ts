import { Component, inject } from '@angular/core';
import { Reviews } from '../reviews/reviews';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [Reviews],
  selector: 'app-product-info',
  styleUrl: './product-info.css',
  templateUrl: './product-info.html',
})
export class ProductInfo {

  private activatedRoute = inject(ActivatedRoute);

  productID:any;
  products:any[]=[];
  product:any={};

  ngOnInit(){
    // Récupération de l'id à partir de l'URl /route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("productId : ",this.productID);

    // Récupération de la liste des produits
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    this.product = this.products.find((p:any) => p.id == this.productID);
    console.log( this.product);
    
  }

}
