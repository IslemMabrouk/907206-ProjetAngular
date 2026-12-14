import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Reviews } from '../reviews/reviews';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { CartService } from '../../services/cart-service';

@Component({
  imports: [Reviews],
  selector: 'app-product-info',
  styleUrl: './product-info.css',
  templateUrl: './product-info.html',
})
export class ProductInfo {

  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  private cartService = inject(CartService);

  productID:any;
  products:any[]=[];
  product:any={};

  ngOnInit(){
    // Récupération de l'id à partir de l'URl /route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("productId : ",this.productID);

    this.productService.getProductById(this.productID).subscribe({
      next : (res:any)=> {
        this.product = res;
        this.cdr.detectChanges();
      },
      error : (err) => {
        console.log(err);
        alert("Erreur récupération produit");
      }
    })


    // Récupération de la liste des produits
    // this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    // this.product = this.products.find((p:any) => p.id == this.productID);
    // console.log( this.product);
    
  }

  addToCart(productObj:any){
    this.cartService.addToCartServ();
  }

}
