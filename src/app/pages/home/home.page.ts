import { Component, DestroyRef } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppStateService } from '../../services/app-state.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, Observable, switchMap, take } from 'rxjs';
import { TaskApiService } from '../../services/task-api.service';

import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonButton, IonIcon, IonCard, IonCardContent, IonList,
  IonItem, IonLabel, IonChip, IonBadge, IonGrid,
  IonRow, IonCol, IonNote, IonSpinner
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';

import {
  addOutline,
  checkmarkCircleOutline,
  timeOutline,
  ellipseOutline,
  calendarOutline,
  listOutline,
  settingsOutline,
  refreshOutline
} from 'ionicons/icons';

import { Task, TaskFilter } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    AsyncPipe, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonButton, IonIcon, IonCard, IonCardContent, IonList,
    IonItem, IonLabel, IonChip, IonBadge, IonGrid,
    IonRow, IonCol, IonNote, IonSpinner
  ]
})
export class HomePage {
  tasks: Task[] = [];
  apiTasks: Task[] = [];
apiLoading = false;
apiError = '';

  private filterSubject = new BehaviorSubject<TaskFilter>('all');

  filteredTasks$: Observable<Task[]>;
  

  constructor(
    private taskService: TaskService,
    private appState: AppStateService,
    destroyRef: DestroyRef
  ){
    this.appState.tasks$
  .pipe(takeUntilDestroyed(destroyRef))
  .subscribe(tasks => {
    this.apiTasks = tasks;
  });

this.appState.loading$
  .pipe(takeUntilDestroyed(destroyRef))
  .subscribe(loading => {
    this.apiLoading = loading;
  });
    addIcons({
      addOutline, checkmarkCircleOutline, timeOutline,
      ellipseOutline, calendarOutline, listOutline, settingsOutline
    });

    this.filteredTasks$ = this.filterSubject.pipe(
      switchMap(filter => this.taskService.getFilteredTasks(filter))
    );

    this.taskService.getTasks()
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe(tasks => {
        this.tasks = tasks;
      });
      this.loadApiTasks();
      
      
  }loadApiTasks(): void {
    this.apiError = '';
  
    this.appState.loadTasks().subscribe({
      error: () => {
        this.apiError = 'Unable to load tasks. Please try again.';
      }
    });
  }

  // Ionic lifecycle hook
  ionViewWillEnter(): void {
    this.taskService.getTasks()
      .pipe(take(1))
      .subscribe(tasks => {
        this.tasks = tasks;
        this.loadApiTasks();
      });
  }

  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingCount(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  setFilter(filter: TaskFilter): void {
    this.filterSubject.next(filter);
  }

  toggleTask(task: Task): void {
    this.taskService.toggleTask(task.id);
  }

  addTask(): void {
    const nextNumber = this.tasks.length + 1;

    this.taskService.addTask(
      `New task ${nextNumber}`,
      'Tap the check button when this task is complete.',
      'New'
    );
  }
}