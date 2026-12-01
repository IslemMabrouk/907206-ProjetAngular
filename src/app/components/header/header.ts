import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private router = inject(Router);


  getConnectedUser(){
    const user = JSON.parse(localStorage.getItem('connectedUser') || 'null');
    return user;
  }

  logout(){
    localStorage.removeItem('connectedUser');
    this.router.navigate(['/signin']);
  }

}
