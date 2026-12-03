import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-products-table',
  styleUrl: './products-table.css',
  templateUrl: './products-table.html',
})
export class ProductsTable {

  // constructor(private router:Router){}
  private router = inject(Router);
  isConnected:boolean=true;

  productsTab:any[]=[];

  ngOnInit(){
    this.productsTab =JSON.parse(localStorage.getItem('productsList') || '[]');
    console.log(this.productsTab);
    
  }

  getPriceStyle(price:number){
    if (price<= 10) {
      return {color : 'blue'}
    } else if (price <=25){
      return {color: 'green'}
    }else {
      return {color:'red'}
    }
  }

  display(id:any){
    this.router.navigate(["/productInfo", id]);
  }

  goToEdit(id:any){
    this.router.navigate(["/editProduct",id]);
  }

  deleteproduct(id:any){
    console.log("Produit supprimé!");
  }
}
