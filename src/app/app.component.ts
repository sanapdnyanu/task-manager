import {
  Component,
  DestroyRef
} from '@angular/core';

import { AsyncPipe } from '@angular/common';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { BehaviorSubject, Observable, switchMap } from 'rxjs';

import {
  IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle,
  IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel,
  IonChip, IonBadge, IonGrid, IonRow, IonCol, IonNote
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';

import {
  addOutline, checkmarkCircleOutline, timeOutline,
  ellipseOutline, calendarOutline, listOutline
} from 'ionicons/icons';

import { Task, TaskFilter } from './models/task.model';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [
    AsyncPipe,
    IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel,
    IonChip, IonBadge, IonGrid, IonRow, IonCol, IonNote
  ]
})
export class AppComponent {

  tasks: Task[] = [];

  private filterSubject = new BehaviorSubject<TaskFilter>('all');

  filteredTasks$: Observable<Task[]>;

  constructor(
    private taskService: TaskService,
    destroyRef: DestroyRef
  ) {
  
    addIcons({
      addOutline, checkmarkCircleOutline, timeOutline,
      ellipseOutline, calendarOutline, listOutline
    });
  
    // Initialize filtered tasks
    this.filteredTasks$ = this.filterSubject.pipe(
      switchMap(filter => this.taskService.getFilteredTasks(filter))
    );
  
    // Subscribe to task updates
    this.taskService.getTasks()
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe(tasks => {
        this.tasks = tasks;
      });
  
  }

  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingCount(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  // Change task filter
  setFilter(filter: TaskFilter): void {
    this.filterSubject.next(filter);
  }

  // Update task status through service
  toggleTask(task: Task): void {
    this.taskService.toggleTask(task.id);
  }

  // Add task through service
  addTask(): void {
    const nextNumber = this.tasks.length + 1;

    this.taskService.addTask(
      `New task ${nextNumber}`,
      'Tap the check button when this task is complete.',
      'New'
    );
  }
}