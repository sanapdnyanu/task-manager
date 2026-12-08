
import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  of,
  finalize,
  shareReplay,
  tap
} from 'rxjs';

import { Task } from '../models/task.model';
import { TaskApiService } from './task-api.service';

export interface AppUser {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppStateService {

  // Demo logged-in user
  private userSubject = new BehaviorSubject<AppUser | null>({
    id: 1,
    name: 'Demo User',
    email: 'demo@example.com'
  });

  readonly currentUser$ = this.userSubject.asObservable();

  // Shared task list
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  readonly tasks$ = this.tasksSubject.asObservable();

  // Loading state
  private loadingSubject = new BehaviorSubject<boolean>(false);
  readonly loading$ = this.loadingSubject.asObservable();

  private loaded = false;
  private request$?: Observable<Task[]>;
  private requestVersion = 0;

  constructor(private taskApiService: TaskApiService) {}

  // Fetch tasks only when needed
  loadTasks(forceRefresh = false): Observable<Task[]> {

    if (!forceRefresh && this.loaded) {
      return of(this.tasksSubject.value);
    }

    if (!forceRefresh && this.request$) {
      return this.request$;
    }

    const version = ++this.requestVersion;
    this.loadingSubject.next(true);

    const request = this.taskApiService.getTasks().pipe(
      tap(tasks => {
        if (version === this.requestVersion) {
          this.tasksSubject.next(tasks);
          this.loaded = true;
        }
      }),
      finalize(() => {
        if (version === this.requestVersion) {
          this.loadingSubject.next(false);
          this.request$ = undefined;
        }
      }),
      shareReplay({ bufferSize: 1, refCount: false })
    );

    this.request$ = request;
    return request;
  }

  // Refresh tasks manually
  refreshTasks(): Observable<Task[]> {
    return this.loadTasks(true);
  }

  // Update logged-in user
  setUser(user: AppUser): void {
    this.userSubject.next(user);
  }

  // Logout and clear cached data
  logout(): void {
    this.requestVersion++;
    this.userSubject.next(null);
    this.tasksSubject.next([]);
    this.loadingSubject.next(false);
    this.loaded = false;
    this.request$ = undefined;
  }
}
