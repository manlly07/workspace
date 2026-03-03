import { Component, OnInit } from '@angular/core';
import { tasks } from '../data/tasks.data';
import { CommonModule } from '@angular/common';
import { TaskStatusEnum } from '../enums/task-status.enum';
import { Tasks } from '../interfaces/tasks.interface';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { enumValidator } from '../utils';
import { PriorityEnum } from '../enums/priority.enum';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  constructor(private fb: FormBuilder) {}

  items: Tasks[] = [];

  taskForm!: FormGroup;

  ngOnInit(): void {
    this.items = tasks;
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      status: [TaskStatusEnum.PENDING, enumValidator(TaskStatusEnum)],
      priority: [PriorityEnum.LOW, enumValidator(PriorityEnum)],
      dueDate: [new Date()],
    });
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
