import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private userService =inject(UserService);

  signupForm!:FormGroup;
  users:any[]=[];


  ngOnInit():void{
    this.signupForm = this.formBuilder.group({
      userName : ['', [Validators.required, Validators.minLength(3)]],
      email : ['', [Validators.required, Validators.email]],
      pwd : ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      confirmPwd : ['', Validators.required],
      gender : ['', Validators.required],
      country: ['', Validators.required],
      clothes:[false],
      accessoires:[false]
    },
    {
      validators: this.passwordMatchValidator
    }
  );
  }

  // AbstractControl : Répresente un controle Angular, ici FormGroup
  passwordMatchValidator(signupForm: AbstractControl){
    // Récupérer le mdp/confimre mdp
    const pwd =signupForm.get('pwd')?.value;
    const confimrPwd = signupForm.get('confirmPwd')?.value;

    // Vérifier s'ils sont identiques
    if (pwd !== confimrPwd){ return {passwordMismatch:true}};    

    // les 2 mdps sont identiques
    return null;
  }

  signup(){
    console.log(this.signupForm.value);

    const formValue =this.signupForm.value;
    let interests =[];
    if (formValue.clothes) interests.push('vetements');
    if (formValue.accessoires) interests.push('accessoires');

    // Créer l'obj final
    const userFinal= {
      userName : formValue.userName,
      email : formValue.email,
      pwd : formValue.pwd,
      gender : formValue.gender,
      interests,
      country : formValue.country
    }
    console.log(userFinal);

    // Appel au service
    this.userService.addUser(userFinal).subscribe({
      next : (res:any) => {
        alert("Inscription réussie!");
        this.router.navigate(["/signin"]);
      },
      error : (err) => {
        console.log(err);
        alert("Erreur Inscription!")
      }
    })


    // Méthode avec LS
    // this.users = JSON.parse(localStorage.getItem('usersList') || '[]');
    // this.users.push(userFinal);
    // localStorage.setItem("usersList", JSON.stringify(this.users));
    // this.signupForm.reset();
    // this.router.navigate(["/signin"]);
    
  }
}
