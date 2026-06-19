import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { User } from "../../shared/models/user.model";

@Injectable({providedIn: 'root'})

export class UserService{
  private baseUrl ='http://localhost:8080/api/users';

  constructor(private http: HttpClient){}

  getCurrentUser(){
    return this.http.get<User>(`${this.baseUrl}/me`);
  }
}
