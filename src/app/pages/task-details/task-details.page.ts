import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonButtons, IonIcon, IonCard,
  IonCardContent, IonChip, IonLabel, IonBackButton,
  IonNote
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { arrowBackOutline, checkmarkCircleOutline } from 'ionicons/icons';

import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-details',
  standalone: true,
  templateUrl: './task-details.page.html',
  imports: [
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonButtons, IonIcon, IonCard,
    IonCardContent, IonChip, IonLabel, IonBackButton,
    IonNote
  ]
})
export class TaskDetailsPage {
  task?: Task;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService
  ) {
    addIcons({ arrowBackOutline, checkmarkCircleOutline });
  }

  ionViewWillEnter(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.task = this.taskService.getTaskById(id);
  }
}
