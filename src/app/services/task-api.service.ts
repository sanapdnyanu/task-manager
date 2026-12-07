
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, retry } from 'rxjs';

import { Task } from '../models/task.model';
import { environment } from '../../environments/environment';

interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskApiService {

  private apiUrl = `${environment.apiUrl}/todos`;

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<ApiTodo[]>(`${this.apiUrl}?_limit=8`).pipe(
      retry(2),
      map((todos) =>
        todos.map((todo) => ({
          id: todo.id,
          title: todo.title,
          description: 'Fetched from the development API.',
          due: 'API sample',
          completed: todo.completed
        }))
      )
    );
  }
}
