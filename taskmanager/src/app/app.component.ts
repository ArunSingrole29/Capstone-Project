import { Component } from '@angular/core'; 
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
//import { ManagerDashboardComponent } from './manager-dashboard/manager-dashboard.component';

 @Component({ 
  selector: 'app-root',
   standalone: true,
   imports: [RouterModule,FormsModule], 
   // // <-- import RouterModule here 
    templateUrl: './app.component.html', 
    styleUrls: ['./app.component.css'] })
     export class AppComponent { title = 'taskmanager'; }