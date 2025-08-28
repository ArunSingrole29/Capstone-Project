import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8090/api/employee';

  constructor(private http: HttpClient) {}

 login(data: { username: string, password: string }) {
  return this.http.post('http://localhost:8090/api/employee/login', data);
}



  register(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/register`, employee);
  }
}
