import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Task, TaskFilter } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasksSubject = new BehaviorSubject<Task[]>([
    {
      id: 1,
      title: 'Complete Day 2 UI task',
      description: 'Build the home screen with Ionic components.',
      due: 'Today',
      completed: false
    },
    {
      id: 2,
      title: 'Review Angular components',
      description: 'Understand standalone components and imports.',
      due: 'Today',
      completed: true
    },
    {
      id: 3,
      title: 'Update project README',
      description: 'Add setup instructions and component inventory.',
      due: 'Tomorrow',
      completed: false
    }
  ]);

  // Get all tasks as an Observable
  getTasks(): Observable<Task[]> {
    return this.tasksSubject.asObservable();
  }
  getTaskById(id: number): Task | undefined {
    return this.tasksSubject.value.find(task => task.id === id);
  }

  // Filter tasks inside the service
  getFilteredTasks(filter: TaskFilter): Observable<Task[]> {
    return this.tasksSubject.asObservable().pipe(
      map(tasks => {
        if (filter === 'pending') {
          return tasks.filter(task => !task.completed);
        }

        if (filter === 'completed') {
          return tasks.filter(task => task.completed);
        }

        return tasks;
      })
    );
  }

  // Add a new task
  addTask(title: string, description: string, due: string): void {
    const currentTasks = this.tasksSubject.value;

    const nextId = currentTasks.length
      ? Math.max(...currentTasks.map(task => task.id)) + 1
      : 1;

    const newTask: Task = {
      id: nextId,
      title,
      description,
      due,
      completed: false
    };

    this.tasksSubject.next([...currentTasks, newTask]);
  }

  // Update task completion status
  toggleTask(taskId: number): void {
    const updatedTasks = this.tasksSubject.value.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    );

    this.tasksSubject.next(updatedTasks);
  }
}