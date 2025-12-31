import type { Task } from '@/domain/entities/task'

export interface CreateTaskInputDTO {
  categoryId: string
  name: string
  description: string
  dueDate: Date
}

export type CreateTaskOutputDTO = Task