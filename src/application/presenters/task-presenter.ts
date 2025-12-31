import type { Task } from '@/domain/entities/task'
import { CategoryPresenter, type CategoryOutputDTO } from './category-presenter'
import { CommentPresenter, type CommentOutputDTO } from './comment-presenter'
import { SubtaskPresenter, type SubtaskOutputDTO } from './subtask-presenter'
import { UserPresenter, type UserOutputDTO } from './user-presenter'

export interface TaskOutputDTO {
  id: string
  name: string
  description: string
  due_date: Date
  category: CategoryOutputDTO
  users: UserOutputDTO[]
  subtasks: SubtaskOutputDTO[]
  comments: CommentOutputDTO[]
}

export class TaskPresenter {
  static toDTO(task: Task): TaskOutputDTO {
    return {
      id: task.id,
      name: task.name,
      description: task.description,
      due_date: task.dueDate,
      category: CategoryPresenter.toDTO(task.category),
      users: task.users.map(UserPresenter.toDTO),
      subtasks: task.subtasks.map(SubtaskPresenter.toDTO),
      comments: task.comments.map(CommentPresenter.toDTO)
    }
  }
}