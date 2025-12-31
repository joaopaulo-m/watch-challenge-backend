import type { Task } from '@/domain/entities/task'

export interface UpdateTaskInputDTO {
  taskId: string
  name?: string
  description?: string
  dueDate?: Date
  categoryId?: string
}

export type UpdateTaskOutputDTO = Task