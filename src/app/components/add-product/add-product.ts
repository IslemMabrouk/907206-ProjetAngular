import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  imports: [FormsModule],
  selector: 'app-add-product',
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductService);

  products:any[]=[];
  product:any={};
  productID:any;

  ngOnInit(){
    // Récupérer Id de la route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');

    // Récupérer les infos du produit à partir de son ID
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    if (this.productID) {
      this.product = this.products.find((p:any) => p.id == this.productID);
    }
    
  }

  addOrEditProduct(productForm:NgForm){
    // Modifier le produit
    if (this.productID) {
      let positionProduct = this.products.findIndex((p:any) => p.id == this.productID);
      console.log(this.products[positionProduct]);
      this.products[positionProduct] = this.product;
      // explication de la modification d'un élément d'un tableau
      // let tab =[1,2,3,4];
      // tab[2] = 5;
      // console.log(tab);
      localStorage.setItem("productsList", JSON.stringify(this.products));
      alert("Produit Modifier !")
    } else{
      // Ajout du produit

      // Appel au Service
      this.productService.addProduct(productForm.value).subscribe({
        next: (res:any) => {
          alert("Produit ajouté avec succès!");
          productForm.resetForm();
        },
        error: (err) =>{
          console.log(err);
          alert("Erreur ajout du produit");
        }
      })
      



    // Ajouter un nouveau produit Avec LocalStorage
    // this.product.id = Date.now();
    // this.products.push(this.product);
    // localStorage.setItem("productsList", JSON.stringify(this.products));
    // alert("Produit ajouté!");
    // productForm.resetForm();
    }
  }
}
