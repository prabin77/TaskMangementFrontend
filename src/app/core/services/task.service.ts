import { HttpClient } from "@angular/common/http";
import { Priority, Task, TaskStatus } from "../../shared/models/task.model";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn:'root'
})
export class TaskService{
  private baseUrl = 'http://localhost:8080/api/tasks';

  constructor (private http: HttpClient){}

  getAllTask(userId: number){
    return this.http.get<Task[]>(`${this.baseUrl}`, {params:{userId}});
  }

  getTaskById(taskId: number, userId: number){
    return this.http.get<Task>(`${this.baseUrl}/${taskId}`,{params:{ userId}});
  }

  createTask(task: any,userId:number){
    return this.http.post<Task>(`${this.baseUrl}`,task,{params:{userId}});
  }

    updateTask(taskId: number,task: any,userId:number){
    return this.http.put<Task>(`${this.baseUrl}/${taskId}`,task,{params:{userId}});
  }

  deletetask(taskId: number, userId: number){
    return this.http.delete(`${this.baseUrl}/${taskId}`,{params:{ userId}})
  }

  getByStatus(status : TaskStatus, userId: number){
    return this.http.get<Task[]>(`${this.baseUrl}/status`,{ params: {status,userId}})
  }

    getByPriority(priority : Priority, userId: number){
    return this.http.get<Task[]>(`${this.baseUrl}/priority`,{ params: {priority,userId}})
  }
}
