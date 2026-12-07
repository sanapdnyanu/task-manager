import { Component } from '@angular/core';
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

interface Task {
  id: number;
  title: string;
  description: string;
  due: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [
    IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
    IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel,
    IonChip, IonBadge, IonGrid, IonRow, IonCol, IonNote
  ]
})
export class AppComponent {
  tasks: Task[] = [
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
  ];

  constructor() {
    addIcons({
      addOutline, checkmarkCircleOutline, timeOutline,
      ellipseOutline, calendarOutline, listOutline
    });
  }

  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingCount(): number {
    return this.tasks.length - this.completedCount;
  }

  toggleTask(task: Task): void {
    task.completed = !task.completed;
  }

  addTask(): void {
    const nextId = Math.max(0, ...this.tasks.map(task => task.id)) + 1;
    this.tasks = [
      {
        id: nextId,
        title: `New task ${nextId}`,
        description: 'Tap the check button when this task is complete.',
        due: 'New',
        completed: false
      },
      ...this.tasks
    ];
  }
}
