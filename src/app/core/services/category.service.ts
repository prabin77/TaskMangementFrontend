import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Category } from '../../shared/models/category.model';


@Injectable({
  providedIn:'root'
})

export class CategoryService{
  private baseUrl ='http://localhost:8080/api/categories';

  constructor( private http: HttpClient){}

  getAllCategory(userId: number){
    return this.http.get<Category[]>(`${this.baseUrl}`,{params:{userId}});
  }

  createCategory(category: any, userId: number){
    return this.http.post<Category>(`${this.baseUrl}`,category,{params:{userId}});
  }

  updateCategory(categoryId: number, category: any, userId: number){
    return this.http.put<Category>(`${this.baseUrl}/${categoryId}`,category,{params:{userId}});
  }

  deleteCategory(categoryId: number, userId: number){
    return this.http.delete(`${this.baseUrl}/${categoryId}`,{params:{userId}});
  }
}
