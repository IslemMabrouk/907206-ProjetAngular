import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { Product } from '../../interfaces/product';

@Component({
  imports: [],
  selector: 'app-products-table',
  styleUrl: './products-table.css',
  templateUrl: './products-table.html',
})
export class ProductsTable {

  // constructor(private router:Router){}
  private router = inject(Router);
  private productService = inject(ProductService);
  isConnected:boolean=true;

  productsTab = signal<Product[]>([]);

  ngOnInit(){
    // this.productsTab =JSON.parse(localStorage.getItem('productsList') || '[]');
     this.productService.getAllProducts().subscribe({
      next : (res:any) =>{
        console.log("reponse : ",res);
        
        this.productsTab.set(res);
      },
      error : (err) => {
        console.log(err);
        alert("Erreur recupération de la liste des produits");
      }
    })
   
    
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
