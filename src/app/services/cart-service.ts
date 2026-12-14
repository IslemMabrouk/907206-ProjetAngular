import { Service, signal } from '@angular/core';
import { count } from 'rxjs';

@Service()
export class CartService {

    // Nombre de produit dans le panier
    cartCount = signal(0);

    // Ajouter un produit au panier
    addToCartServ(){
        this.cartCount.update(count => count +1);
    }
}
