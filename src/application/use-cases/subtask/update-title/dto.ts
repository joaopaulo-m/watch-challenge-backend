import type { Subtask } from '@/domain/entities/subtask'

export interface UpdateSubtaskTitleInputDTO {
  subtaskId: string
  title: string
}

export type UpdateSubtaskTitleOutputDTO = Subtask