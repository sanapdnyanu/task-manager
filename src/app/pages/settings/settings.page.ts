import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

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
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonCard, IonCardContent,
    IonList, IonItem, IonLabel, IonIcon
  ]
})
export class SettingsPage {
  constructor() {
    addIcons({ settingsOutline, homeOutline });
  }
}