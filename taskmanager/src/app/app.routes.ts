import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EmployeeLoginComponent } from './employee-login/employee-login.component';
import { EmployeeRegisterComponent } from './employee-register/employee-register.component';
import { ManagerLoginComponent } from './manager-login/manager-login.component';
import { ManagerDashboardComponent } from './manager-dashboard/manager-dashboard.component';
import { EmployeeDashboardComponent } from './employee-dashboard/employee-dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'employee-login', component: EmployeeLoginComponent },
  { path: 'employee-register', component: EmployeeRegisterComponent },
  { path: 'manager-login', component: ManagerLoginComponent },
  { path: 'manager-dashboard', component: ManagerDashboardComponent },
  { path: 'employee-dashboard', component: EmployeeDashboardComponent },
  { path: '**', redirectTo: '' } // fallback route
];
