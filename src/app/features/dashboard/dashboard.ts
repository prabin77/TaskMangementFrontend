
import { Priority, Task, TaskStatus } from '../../shared/models/task.model';
import { TaskService } from '../../core/services/task.service';
import{NgFor, NgIf} from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Component,OnInit,ChangeDetectorRef  } from '@angular/core';
import { Category } from '../../shared/models/category.model';
import { CategoryService } from '../../core/services/category.service';
import { UserService } from '../../core/services/user.service';


@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, NgFor,NgIf],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  tasks: Task[]=[];
  userId: number=0;
  showForm: boolean = false;
todoTasks: Task[] = [];
inProgressTasks: Task[] = [];
doneTasks: Task[] = [];
showEditForm : boolean = false;
selectedTask: any= null;
categories : Category[] =[];
showCategoryForm :boolean= false;
isLoading: boolean = false;
taskFormError: string = '';

newCategory={
  name : '',
  color:'#000000'
}

newTask = {
    title: '',
    description: '',
    status: 'TODO',
    priority: 'LOW',
    dueDate: '',
    category: null as any
}

  constructor(
    private authService : AuthService,
     private taskService: TaskService,
     private categoryService : CategoryService,
     private userService : UserService,
      private router:Router,
     private cdr: ChangeDetectorRef){}



// in ngOnInit — load user first, then tasks
ngOnInit() {
  this.isLoading = true;
    this.userService.getCurrentUser().subscribe({
        next: (user) => {
            this.userId = user.id;
            this.loadData();  // load tasks and categories after getting userId
        }
    });
}
loadData() {
    this.taskService.getAllTask(this.userId).subscribe({
        next: (data) => {
            this.tasks = [...data];
            this.filterTasks();
            this.isLoading = false;
            this.cdr.detectChanges();
        },
        error: (err) => {
            console.log('Error:', err);
            this.isLoading = false;
        }
    });

    setTimeout(() => {
        this.categoryService.getAllCategory(this.userId).subscribe({
            next: (data) => {
                this.categories = data;
                this.cdr.detectChanges();
            }
        });
    }, 0);
}

filterTasks() {
    this.todoTasks = this.tasks.filter(t => t.status === 'TODO');
    this.inProgressTasks = this.tasks.filter(t => t.status === 'IN_PROGRESS');
    this.doneTasks = this.tasks.filter(t => t.status === 'DONE');
     console.log('todoTasks:', this.todoTasks.length);      // ← add
    console.log('inProgressTasks:', this.inProgressTasks.length); // ← add
    console.log('doneTasks:', this.doneTasks.length);
}

  loadTasks(){
    this.taskService.getAllTask(this.userId).subscribe({
      next:(data)=>{
        this.tasks= [...data];
      },
      error:(err)=>{
        console.log("Failed to load tasks")
      }
    });
  }

  deleteTask(taskId : number){
     const confirmed = confirm('Are you sure you want to delete this task?');
    if (!confirmed) {
        return;
    }
    this.taskService.deletetask(taskId, this.userId).subscribe({
      next:()=>{
          this.tasks= this.tasks.filter(t => t.id !== taskId);
           this.filterTasks();
      },
      error:(err)=>{
        console.log("Deletion Failed!!")
      }
    })
  }
createTask() {
    if (!this.newTask.title.trim()) {
        this.taskFormError = 'Title is required';
        return;
    }

    this.taskFormError = '';

    this.taskService.createTask(this.newTask, this.userId).subscribe({
        next: (task) => {
            this.tasks.push(task);
            this.filterTasks();
            this.showForm = false;
            this.newTask = {
                title: '',
                description: '',
                status: 'TODO',
                priority: 'LOW',
                dueDate: '',
                category: null as any
            };
        },
        error: (err) => {
            console.log('Failed to create task');
            this.taskFormError = 'Failed to create task. Please try again.';
        }
    });
}
updateTask(){
  this.taskService.updateTask(this.selectedTask.id,this.selectedTask, this.userId).subscribe({
    next:(task)=>{
      const index= this.tasks.findIndex(t=> t.id === task.id);
      if(index !== -1){
        this.tasks[index] = task;
      }
         this.filterTasks();
         this.showEditForm= false;
        this.selectedTask= null;
    },
    error:(err)=>{
      console.log("Error updating task");
    }

  })
}

editTask( task: Task){
 this.selectedTask= {...task};
 this.showEditForm= true;
}
  logout(){
    this.authService.logout();
    this.router.navigate(['/login'])
  }

createCategory(){
  this.categoryService.createCategory(this.newCategory, this.userId).subscribe({
    next:(category)=>{
      this.categories.push(category);
      this.showCategoryForm= false;
      this.newCategory= {
        name:'',
        color:'#000000'
      };
    },
    error:(err)=>{
      console.log("Error creating category")
    }
  })
}

deleteCategory(categoryId: number){
   const confirmed = confirm('Are you sure you want to delete this Category?');
    if (!confirmed) {
        return;
    }
this.categoryService.deleteCategory(categoryId, this.userId).subscribe({
  next:()=>{
    this.categories= this.categories.filter(t=>t.id !== categoryId);

  }  ,
  error:(err)=>{
        console.log("Deletion Failed!!")
      }
});
}

}
