import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Employee } from '../models/employee.model';

@Component({
  selector: 'app-employee-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-register.component.html',
  styleUrls: ['./employee-register.component.css']
})
export class EmployeeRegisterComponent {
  name = '';
  username = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
  const employee: Employee = { name: this.name, username: this.username, password: this.password };
  this.authService.register(employee).subscribe({
    next: (res: any) => {
      // res.message = "Registered successfully"
      // res.employeeId = the ID assigned by backend
      alert(`${res.message} Your Employee ID is: ${res.employeeId}`);
      this.router.navigate(['/employee-login']);
    },
    error: (err) => {
      if (err.error && err.error.error) {
        alert('Registration failed: ' + err.error.error);
      } else {
        alert('Registration failed');
      }
    }
  });
}

}
