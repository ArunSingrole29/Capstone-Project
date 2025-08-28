import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { EmployeeSummary } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})


export class TaskService {
  private baseUrl = 'http://localhost:8090/api';

  constructor(private http: HttpClient) {}

  // task.service.ts
getAllTasks(): Observable<Task[]> {
  return this.http.get<Task[]>('http://localhost:8090/api/manager/tasks');
}


getAllEmployees(): Observable<EmployeeSummary[]> {
    return this.http.get<EmployeeSummary[]>(`${this.baseUrl}/manager/employees`);
  }


  getTasksByEmployee(empId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/employee/${empId}/tasks`);
  }

  createTask(task: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/manager/tasks`, task);
}

 // task.service.ts
updateTaskStatus(empId: number, taskId: number, status: string) {
  return this.http.put(
    `http://localhost:8090/api/employee/${empId}/tasks/${taskId}/status?status=Completed`, 
    {}
  );
}

  deleteTask(taskId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/manager/tasks/${taskId}`, { responseType: 'text' });
  }

updateTask(taskId: number, updateData: { deadline?: string; employeeId?: number }): Observable<any> {
  return this.http.put(`http://localhost:8090/api/manager/tasks/${taskId}`, updateData);
}


}
