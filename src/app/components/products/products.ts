import { Component } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { DatePipe, JsonPipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { TransformPipe } from '../../pipes/transform-pipe';
import { ReversePipe } from '../../pipes/reverse-pipe';

@Component({
  imports: [ProductCard, TitleCasePipe, UpperCasePipe, DatePipe, JsonPipe, TransformPipe, ReversePipe],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  products:any[]=[];
  actualDate:Date= new Date(); 

  ngOnInit(){
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    console.log(this.products);
  }

  onDeleteProduct(id:any){
    console.log("Hello from products.ts", id);
    // Supprimer le produit
    // filter(): méthode JS permet de parcourir un tableau et de créer un nouveau tableau contennat uniqument les éléments qui respectent une condition
    let productsList = this.products.filter((product:any)=> product.id !== id);
    // Mettre à jour du LS
    localStorage.setItem('productsList', JSON.stringify(productsList));

    // Mettre à jour la liste affiché dns le comp
    this.products = productsList;

  }
}
