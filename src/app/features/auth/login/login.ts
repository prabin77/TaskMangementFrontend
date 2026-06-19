import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 email: string='';
 password:  string='';
 errorMessage: string='';

 constructor(private authService: AuthService, private router: Router){}

 login(){
  this.authService.login(this.email, this.password).subscribe({
    next:(token: any) =>{
            localStorage.setItem('token', token);

      this.router.navigate(['/dashboard'])
    },
    error:(err)=>{
      console.log('ERROR', err);
      this.errorMessage = 'Invalid email or password';
    }
  });

 }

}
