import { Component, OnInit } from '@angular/core';
import { tasks } from '../data/tasks.data';
import { CommonModule } from '@angular/common';
import { TaskStatusEnum } from '../enums/task-status.enum';
import { Tasks } from '../interfaces/tasks.interface';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  items: Tasks[] = [];

  taskForm = new FormGroup<Particular<Tasks>({
    title: new FormControl(''),
    // description: new
  });
  
  ngOnInit(): void {
    this.items = tasks;
  }

  handleMarkAsDone(id: string) {
    const task = this.items.find((item) => item.id === id);

    if (task) {
      task.status = TaskStatusEnum.DONE;
      task.updatedAt = new Date();
    }
  }

  handleDelete(id: string) {
    console.log('delete', id);
    this.items = this.items.filter((item) => item.id !== id);
  }
  handleAdd() {}
}
