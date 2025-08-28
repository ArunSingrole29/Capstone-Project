import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-dashboard.component.html',
  styleUrls: ['./employee-dashboard.component.css']
})
export class EmployeeDashboardComponent implements OnInit {
  tasks: Task[] = [];
  employeeName: string | null = '';
  employeeId: number | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.employeeId = Number(localStorage.getItem('empId'));
    this.employeeName = localStorage.getItem('empName');

    if (this.employeeId) {
      this.loadTasks(this.employeeId);
    }
  }

  loadTasks(empId: number) {
    this.taskService.getTasksByEmployee(empId).subscribe({
      next: (tasks) => this.tasks = tasks,
      error: (err) => console.error('Error loading tasks:', err)
    });
  }

  updateStatus(taskId: number, status: string) {
    if (!this.employeeId) return;

    this.taskService.updateTaskStatus(this.employeeId, taskId, status).subscribe({
      next: () => {
        alert('Task status updated successfully');
        this.loadTasks(this.employeeId!); // reload tasks to reflect change
      },
      error: (err) => console.error('Error updating task:', err)
    });
  }
}
