
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

import { AppStateService } from './app-state.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private authenticatedSubject = new BehaviorSubject<boolean>(false);

  constructor(private appState: AppStateService) {}

  // Check login status
  isAuthenticated(): boolean {
    return this.authenticatedSubject.value;
  }

  // Login function
  login(email: string, password: string): Observable<boolean> {

    // Demo-only validation
    const valid =
      email.trim().length > 0 &&
      password.length > 0;

    return of(valid).pipe(
      delay(500),
      tap(success => {
        if (success) {
          this.authenticatedSubject.next(true);

          this.appState.setUser({
            id: 1,
            name: 'Demo User',
            email: email
          });
        }
      })
    );
  }

  // Logout function
  logout(): void {
    this.authenticatedSubject.next(false);
    this.appState.logout();
  }
}
