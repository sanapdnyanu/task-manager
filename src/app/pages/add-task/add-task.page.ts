
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonButton, IonCard,
  IonCardContent, IonInput, IonTextarea, IonNote,
  IonItem
} from '@ionic/angular/standalone';

import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  standalone: true,
  templateUrl: './add-task.page.html',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonButton, IonCard,
    IonCardContent, IonInput, IonTextarea, IonNote,
    IonItem
  ]
})
export class AddTaskPage {

  taskForm;

  constructor(
    private formBuilder: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {
    this.taskForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(5)]],
      due: ['', Validators.required]
    });
  }

  get titleControl() {
    return this.taskForm.controls.title;
  }

  get descriptionControl() {
    return this.taskForm.controls.description;
  }

  get dueControl() {
    return this.taskForm.controls.due;
  }

  submitTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const { title, description, due } = this.taskForm.getRawValue();

    this.taskService.addTask(title!, description!, due!);

    this.taskForm.reset();
    this.router.navigate(['/home']);
  }

  resetForm(): void {
    this.taskForm.reset();
  }
}
