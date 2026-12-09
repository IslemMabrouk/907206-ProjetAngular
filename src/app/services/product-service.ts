import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../interfaces/product';

@Injectable({
    providedIn: 'root',
})
export class ProductService {

    // Destination / Adresse
    productURL:string = "http://localhost:3000/products";
    // obj !:Product; //exemple

    // Livreur
    private httpClient = inject(HttpClient);


    // Récupération de la liste des produits
    getAllProducts(){
        // this.obj.getPriceWithTax(); //exemple
        return this.httpClient.get<Product[]>(this.productURL);
    }

    //Reponse : string, boolean, produitObj + id (auto généré)
    addProduct(productObj:Product){
        return this.httpClient.post(this.productURL, productObj);
    }

    // Reponse : productObj || null
    getProductById(id:string){
        // return this.httpClient.get(this.productURL + "/" + id);
        return this.httpClient.get(`${this.productURL}/${id}`);
    }

    // Reponse : string || boolean
    deleteProduct(id:string){
        return this.httpClient.delete(this.productURL + '/' + id);
    }

    // Reponse : string || boolean || productObj + id
    updateProduct(productObj:Product){
        return this.httpClient.put(this.productURL + '/' + productObj.id, productObj);
    }

}
