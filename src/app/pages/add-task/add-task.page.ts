import { Component } from '@angular/core';
import { TodoService } from 'src/app/services/todo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.page.html',
  styleUrls: ['./add-task.page.scss'],
  standalone: false // <--- ESTA LÍNEA ARREGLA EL ERROR
})
export class AddTaskPage {
  title = '';
  desc = '';
  type = 'Casa';

  constructor(private todoService: TodoService, private router: Router) { }

  save() {
    if (this.title.length > 0) {
      this.todoService.addTask(this.title, this.desc, this.type);
      this.router.navigate(['/home']);
    }
  }
}