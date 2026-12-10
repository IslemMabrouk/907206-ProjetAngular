import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    // Destination //Adresse
    userURl: string = 'http://localhost:3000/users';
    // Livreur
    private httpClient = inject(HttpClient);

    addUser(userObj:any){
        return this.httpClient.post(this.userURl, userObj);
    }

    getAllUsers(){
      return this.httpClient.get<any[]>(this.userURl);
    }

    updateUser(userObj:any){
        return this.httpClient.put(this.userURl + "/" + userObj.id, userObj);
    }

    // Se connecter Avec Vrai DB et BE
    // signin(signinData:{email:string, pwd:string}){
    //     return this.httpClient.post(this.userURl + "/login", signinData);
    // }

    // Pour tester avec Json-server
    signin(signinData:{email:string, pwd:string}){
        return this.httpClient.get(this.userURl, {
            params: {
                email: signinData.email,
                pwd: signinData.pwd
            }
        });
    };
}
