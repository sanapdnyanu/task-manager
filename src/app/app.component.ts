import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Task } from './models/task.model';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  tasks: Task[] = [];
  newTaskTitle = '';
  readonly welcomeMessage = 'Your simple space to plan and track your work.';

  constructor(private readonly taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }

  addTask(): void {
    this.tasks = this.taskService.addTask(this.newTaskTitle);
    this.newTaskTitle = '';
  }

  toggleTask(taskId: number): void {
    this.tasks = this.taskService.toggleTask(taskId);
  }

  get completedCount(): number {
    return this.tasks.filter((task: Task) => task.completed).length;
  }
}