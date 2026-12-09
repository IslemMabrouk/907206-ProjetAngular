import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { UserService } from '../../services/user-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-users-table',
  styleUrl: './users-table.css',
  templateUrl: './users-table.html',
})
export class UsersTable {
  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef);

  userTab:any[]=[];
  editID :string | null=null;

  ngOnInit(){
    this.loadUsers();
  }

  loadUsers(){
    this.userService.getAllUsers().subscribe({
      next : (res:any) =>{
        console.log(res);
        this.userTab = res;
        this.cdr.detectChanges();  
      },
      error : (err) =>{
        console.log(err);
        alert("Erreur Affichage liste d'utilisateur")
      }
    })
  }

  save(userObj:any){
    this.userService.updateUser(userObj).subscribe({
      next : (res:any) => {
        alert("Utilisateur Modifié!");
        this.editID=null;
        this.cdr.detectChanges();  
      },
      error: (err) =>{
        console.log(err);
        alert("Erreur modification utilisateur");
      }
    })
  }
}
