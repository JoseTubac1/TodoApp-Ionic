import { Component, OnInit } from '@angular/core';
import { TodoService, Task } from '../services/todo.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false // <--- ESTA ES LA SOLUCIÓN MÁGICA
})
export class HomePage implements OnInit {
  tasks: Task[] = [];
  pendingCount = 0;
  completedCount = 0;

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.todoService.getTasks().subscribe(res => {
      this.tasks = res;
      this.calculateStats();
    });
  }

  calculateStats() {
    this.pendingCount = this.tasks.filter(t => !t.isCompleted).length;
    this.completedCount = this.tasks.filter(t => t.isCompleted).length;
  }

  toggleTask(task: Task) {
    this.todoService.updateStatus(task.id);
  }

  deleteTask(id: number) {
    this.todoService.deleteTask(id);
  }
}