import { Subtask } from '@/domain/entities/subtask'

export type PersistenceSubtask = {
  id: string
  task_id: string
  title: string
  is_completed: boolean
}

export class SubtaskMapper {
  static toDomain(raw: PersistenceSubtask): Subtask {
    return new Subtask({
      taskId: raw.task_id,
      title: raw.title,
      isCompleted: raw.is_completed
    }, raw.id)
  }

  static toPersistence(domain: Subtask): PersistenceSubtask {
    return {
      id: domain.id,
      task_id: domain.taskId,
      title: domain.title,
      is_completed: domain.isCompleted
    }
  }
}