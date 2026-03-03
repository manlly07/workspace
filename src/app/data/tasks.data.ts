import { PriorityEnum } from '../enums/priority.enum';
import { TaskStatusEnum } from '../enums/task-status.enum';
import { Tasks } from '../interfaces/tasks.interface';

export const tasks: Tasks[] = [
  {
    id: '1',
    title: 'Học Angular Component',
    description: 'Hiểu @Component và data binding',
    status: TaskStatusEnum.DONE,
    priority: PriorityEnum.HIGH,
    createdAt: new Date('2026-03-01'),
    updatedAt: new Date('2026-03-02'),
  },
  {
    id: '2',
    title: 'Học Angular Service',
    description: 'Dependency Injection và Observable',
    status: TaskStatusEnum.PROCESS,
    priority: PriorityEnum.MEDIUM,
    createdAt: new Date('2026-03-02'),
  },
  {
    id: '3',
    title: 'Làm mini project',
    status: TaskStatusEnum.PENDING,
    priority: PriorityEnum.LOW,
    createdAt: new Date('2026-03-03'),
  },
];
