import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class userService {
    // Destination //Adresse
    userURl: string = 'http://localhost:3000/users';
    // Livreur
    private httpClient = inject(HttpClient);

    addUser(userObj:any){
        return this.httpClient.post(this.userURl, userObj);
    }
}
