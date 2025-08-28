import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-login.component.html',
  styleUrls: ['./employee-login.component.css']
})
export class EmployeeLoginComponent {
  username = '';
  password = '';
  successMessage: string = '';
   errorMessage: string = '';
  constructor(private authService: AuthService, private router: Router) {}

  login() {
    const loginData = { username: this.username, password: this.password };
    this.authService.login(loginData).subscribe({
      next: (res: any) => {
        // Save employee info to localStorage
        this.errorMessage = ''; 
        this.successMessage = res.message;
        localStorage.setItem('empId', res.employeeId);
        localStorage.setItem('empName', res.employeeName);

        alert(res.message);
        this.router.navigate(['/employee-dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error ? err.error : 'Login failed'; // set error message
        this.successMessage = ''; // clear success if login fails
      }
    });
  }
}
