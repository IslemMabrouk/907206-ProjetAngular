import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class Signin {
private formBuilder = inject(FormBuilder);
private router = inject(Router);
private userService = inject(UserService);
private authSercive = inject(AuthService);

signinForm!:FormGroup;
errorMsg:string='';


ngOnInit(){
  this.signinForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    pwd: ['', Validators.required]
  })
}


// Méthode avec appel au service
signin() {
  const signinFormValue = this.signinForm.value;

  this.userService.signin(signinFormValue).subscribe({
    next: (res:any) => {

      console.log('Résultat JSON Server :', res);

      if (res.length > 0) {

        const userConnected = res[0];

        this.authSercive.SigninAuth(userConnected);

        if (userConnected.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['']);
        }

      } else {
        this.errorMsg = 'Email ou mot de passe incorrect !';
      }
    },
    error: (err) => {
      console.log(err);
      this.errorMsg = 'Erreur de connexion au serveur !';
    }
  });
}


// Méthode avec LS
// signin(){
//   const signinFormValue = this.signinForm.value;
//   console.log(signinFormValue);
  
//   Récupération de la liste d'utilisateurs
//   const users = JSON.parse(localStorage.getItem('usersList') || "[]");
//   console.log(users);

//   let user = users.find((elt:any)=>
//     elt.email === signinFormValue.email && elt.pwd === signinFormValue.pwd
//   );
//   console.log(user);
  
//   if (user) {
//     localStorage.setItem('connectedUser', JSON.stringify(user));
//     this.router.navigate(['']);
//   } else {
//     this.errorMsg = "Email ou Mot de passe incorrect";
//   }
  
// }

}
