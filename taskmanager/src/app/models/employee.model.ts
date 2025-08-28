import { Task } from './task.model';

export interface Employee {
  id?: number;        
  name: string;
  username: string;
  password: string;
  tasks?: Task[];
}
export interface EmployeeSummary {
  id: number;
  name: string;
  username: string;
  taskCount: number;
}