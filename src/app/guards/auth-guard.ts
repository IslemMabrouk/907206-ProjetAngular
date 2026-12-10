import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
 
  const router = inject(Router);
  const authService = inject(AuthService);

  const user = authService.connectedUser();

  if (user?.role === "admin") {
    return true;
  }else{
    router.navigate(['/']);
    return false;
  }
};
