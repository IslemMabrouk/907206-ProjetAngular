import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../interfaces/product';
import { filter, map } from 'rxjs';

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
    // getAllProducts(){
        // this.obj.getPriceWithTax(); //exemple
        // return this.httpClient.get<Product[]>(this.productURL).pipe(
        //     map( products => 
        //         products.map(product =>{
                    // Modifier directement les élements de la liste
                    // product.name = product.name.toUpperCase();
                    // return product;
                // })
            // )

        // );
    // }


     getAllProducts(){
        return this.httpClient.get<Product[]>(this.productURL).pipe(
            filter(product => product.stock > 0),
            map( products => 
                products.map(product =>({
                    ...product,
                    priceWithTax : product.price * 1.19,
                    isAvailable : product.stock > 0,
                }))
            ),
            // map(products => products.filter(product => product.isAvailable))
        );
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
