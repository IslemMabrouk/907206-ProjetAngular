import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-add-product',
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  private activatedRoute = inject(ActivatedRoute);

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
    // Ajouter un nouveau produit
    this.product.id = Date.now();
    this.products.push(this.product);
    localStorage.setItem("productsList", JSON.stringify(this.products));
    alert("Produit ajouté!");
    productForm.resetForm();
    }
  }
}
