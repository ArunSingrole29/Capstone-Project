import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ManagerAuthService } from '../services/services/manager-auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manger-login',
  templateUrl: './manager-login.component.html',
  styleUrls: ['./manager-login.component.css'],
   standalone: true,              // <-- it's standalone
  imports: [FormsModule, CommonModule] 
})
export class ManagerLoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: ManagerAuthService, private router: Router) {}

  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res: any) => {
        localStorage.setItem('manager', JSON.stringify(res));
        this.router.navigate(['/manager-dashboard']); // after successful login

      },
      error: (err: any) => {
        console.error('Login error',err);
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
