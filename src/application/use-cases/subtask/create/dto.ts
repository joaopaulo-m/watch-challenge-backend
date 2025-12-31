import type { Subtask } from '@/domain/entities/subtask'

export interface CreateSubtaskInputDTO {
  taskId: string
  title: string
}

export type CreateSubtaskOutputDTO = Subtask