import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';

interface EmployeeSummary {
  id: number;
  name: string;
  username: string;
  taskCount: number;
}

interface TaskCreateForm {
  title: string;
  description: string;
  deadline?: string;
  employeeId?: number;
}

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manager-dashboard.component.html',
  styleUrls: ['./manager-dashboard.component.css']
})
export class ManagerDashboardComponent implements OnInit {
  tasks: any[] = [];
  employees: EmployeeSummary[] = [];

  newTask: TaskCreateForm = {
    title: '',
    description: '',
    deadline: '',
    employeeId: undefined
  };

  constructor(
    private taskService: TaskService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadTasks();
  }

  loadEmployees(): void {
  this.taskService.getAllEmployees().subscribe({
    next: (res) => {
      //console.log("Employees API Response:", res);  // 👈 check structure
      this.employees = res;
    },
    error: (err) => console.error('Error loading employees', err)
  });
}


  loadTasks(): void {
    this.taskService.getAllTasks().subscribe({
      next: (res: any[]) => this.tasks = res,
      error: (err) => console.error('Error loading tasks', err)
    });
  }

  createTask(): void {
    if (!this.newTask.title) return alert('Title is required');

    this.taskService.createTask(this.newTask).subscribe({
      next: (res) => {
        this.tasks.push(res);
        this.newTask = { title: '', description: '', deadline: '', employeeId: undefined };
      },
      error: (err) => console.error('Error creating task', err)
    });
  }

  deleteTask(taskId: number | undefined): void {
    if (!taskId) return;
    this.taskService.deleteTask(taskId).subscribe({
      next: () => this.tasks = this.tasks.filter(t => t.id !== taskId),
      error: (err) => console.error('Error deleting task', err)
    });
  }


  
editTaskId: number | null = null;
editTask: any = {};

startEdit(task: any): void {
  this.editTaskId = task.id;
  this.editTask = {
    deadline: task.deadline,
    employeeId: task.employee?.id || null
  };
}

saveTask(taskId: number): void {
  this.taskService.updateTask(taskId, this.editTask).subscribe({
    next: (updatedTask) => {
      console.log("Task updated:", updatedTask);
      // update in UI
      const index = this.tasks.findIndex(t => t.id === taskId);
      if (index !== -1) this.tasks[index] = updatedTask;

      this.editTaskId = null;
      this.editTask = {};
    },
    error: (err) => console.error("Error updating task", err)
  });
}



}
