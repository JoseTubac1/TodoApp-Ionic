import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  description: string;
  type: 'Trabajo' | 'Casa' | 'Negocios'; // Requisito de la rúbrica
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  // Usamos BehaviorSubject para que la lista se actualice sola en todas partes
  private tasks = new BehaviorSubject<Task[]>([
    { id: 1, title: 'Ejemplo Inicial', description: 'Tarea de prueba', type: 'Casa', isCompleted: false }
  ]);

  getTasks() {
    return this.tasks.asObservable();
  }

  getTask(id: number) {
    return this.tasks.value.find(t => t.id === id);
  }

  addTask(title: string, desc: string, type: any) {
    const newTask: Task = {
      id: Date.now(), // Genera un ID único basado en la hora
      title,
      description: desc,
      type,
      isCompleted: false
    };
    this.tasks.next([...this.tasks.value, newTask]);
  }

  updateStatus(id: number) {
    const tasks = this.tasks.value.map(t => {
      if (t.id === id) t.isCompleted = !t.isCompleted;
      return t;
    });
    this.tasks.next(tasks);
  }

  deleteTask(id: number) {
    const tasks = this.tasks.value.filter(t => t.id !== id);
    this.tasks.next(tasks);
  }
}