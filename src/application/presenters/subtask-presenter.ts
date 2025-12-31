import type { Subtask } from '@/domain/entities/subtask'

export interface SubtaskOutputDTO {
  id: string
  title: string
  is_completed: boolean
}

export class SubtaskPresenter {
  static toDTO(subtask: Subtask): SubtaskOutputDTO {
    return {
      id: subtask.id,
      title: subtask.title,
      is_completed: subtask.isCompleted
    }
  }
}