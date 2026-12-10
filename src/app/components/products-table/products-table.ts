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

  productsTab = signal<Product[]>([]); //signal() => créer un Signal

  ngOnInit(){
    // this.productsTab =JSON.parse(localStorage.getItem('productsList') || '[]');
    this.loadProducts();
    
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (res: any) => {
        console.log("reponse : ", res);

        this.productsTab.set(res);
      },
      error: (err) => {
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

  display(id:string){
    this.router.navigate(["/productInfo", id]);
  }

  goToEdit(id:string){
    this.router.navigate(["/editProduct",id]);
  }

  deleteproduct(id:string){
    this.productService.deleteProduct(id).subscribe({
      next: (res:any) =>{
        this.loadProducts();
        alert("Produit supprimé avec succès!");
      },
      error: (err) => {
        console.log(err);
        alert("Erreur supprimer un produit");
      }
    })
  }
}
