import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    { id: 1, title: 'Explore the Ionic project structure', completed: true },
    { id: 2, title: 'Understand Angular components and templates', completed: false },
    { id: 3, title: 'Learn TypeScript interfaces', completed: false }
  ];

  getTasks(): Task[] {
    return [...this.tasks];
  }

  addTask(title: string): Task[] {
    const cleanedTitle = title.trim();

    if (cleanedTitle.length > 0) {
      const nextId = this.tasks.length > 0
        ? Math.max(...this.tasks.map((task: Task) => task.id)) + 1
        : 1;

      this.tasks = [
        ...this.tasks,
        { id: nextId, title: cleanedTitle, completed: false }
      ];
    }

    return this.getTasks();
  }

  toggleTask(taskId: number): Task[] {
    this.tasks = this.tasks.map((task: Task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );

    return this.getTasks();
  }
}