import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class Signin {
private formBuilder = inject(FormBuilder);
private router = inject(Router);

signinForm!:FormGroup;
errorMsg:string='';


ngOnInit(){
  this.signinForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    pwd: ['', Validators.required]
  })
}

signin(){
  const signinFormValue = this.signinForm.value;
  console.log(signinFormValue);
  
  // Récupération de la liste d'utilisateurs
  const users = JSON.parse(localStorage.getItem('usersList') || "[]");
  console.log(users);

  let user = users.find((elt:any)=>
    elt.email === signinFormValue.email && elt.pwd === signinFormValue.pwd
  );
  console.log(user);
  
  if (user) {
    localStorage.setItem('connectedUser', JSON.stringify(user));
    this.router.navigate(['']);
  } else {
    this.errorMsg = "Email ou Mot de passe incorrect";
  }
  
}

}
