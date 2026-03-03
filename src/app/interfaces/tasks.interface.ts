import { PriorityEnum } from '../enums/priority.enum';
import { TaskStatusEnum } from '../enums/task-status.enum';

export interface Tasks {
  id: string;
  title: string;
  description?: string;
  status: TaskStatusEnum;
  priority: PriorityEnum;
  dueDate?: Date;
  createdAt: Date;
  updatedAt?: Date;
}
