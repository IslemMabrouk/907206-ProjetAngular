import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { CartService } from '../../services/cart-service';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private router = inject(Router);
  authService = inject(AuthService);
  cartService = inject(CartService);




  logout(){
    this.authService.logoutAuth();
    this.router.navigate(['/signin']);
  }

}
