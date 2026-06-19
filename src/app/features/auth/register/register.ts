import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username : string="";
  email : string ="";
  password: string="";
  errorMessage: string ="";
  successMessage: string ="";

  constructor(private authService: AuthService, private router :Router){}

  register(){
    this.authService.register({
      username:this.username,
      email: this.email ,
      password: this.password}).subscribe({
          next:()=>{
            this.successMessage="Registration Successfull";
            setTimeout(()=>{
     this.router.navigate(["/login"])
            },1500)

          },
          error:(err)=>{
            console.log('ERROR', err);
             this.errorMessage="Registration Failed! Try again later."
          }
      })
  }
}
