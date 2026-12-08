import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';

import {
  AppStateService,
  AppUser
} from '../../services/app-state.service';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonCard, IonCardContent,
  IonList, IonItem, IonLabel, IonIcon
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { settingsOutline, homeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-settings',
  standalone: true,
  templateUrl: './settings.page.html',
  imports: [
    AsyncPipe,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon
  ]
})
export class SettingsPage {

  currentUser$!: Observable<AppUser | null>;

  constructor(
    private appState: AppStateService,
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ settingsOutline, homeOutline });
    this.currentUser$ = this.appState.currentUser$;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}