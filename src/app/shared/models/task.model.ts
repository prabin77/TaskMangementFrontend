import {User} from './user.model';
import {Category} from './category.model';


export enum TaskStatus{
  TODO='TODO',
  IN_PROGRESS ='IN_PROGRESS',
  DONE = 'DONE'
  }

export enum Priority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH'
}

export interface Task{
  id:number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  user: User;
  category?: Category;
  }
