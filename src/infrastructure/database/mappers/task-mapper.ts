import { Task } from '@/domain/entities/task'
import { CategoryMapper, type PersistenceCategory } from './category-mapper'
import { CommentMapper, type PersistenceComment } from './comment-mapper'
import { SubtaskMapper, type PersistenceSubtask } from './subtask-mapper'
import { UserMapper, type PersistenceUser } from './user-mapper'

export type PersistenceTask = {
  id: string
  name: string
  description: string
  due_date: Date
  category: PersistenceCategory
  users_tasks: { user: PersistenceUser }[]
  subtasks: PersistenceSubtask[]
  comments: PersistenceComment[]
}

export type PersistenceTaskForCreate = Omit<PersistenceTask, 'category' | 'subtasks' | 'comments'> & {
  categoryId: string
}

export type PersistenceTaskForUpdate = Omit<PersistenceTask, 'category' | 'subtasks' | 'comments'> & {
  categoryId: string
}

export class TaskMapper {
  static toDomain(raw: PersistenceTask): Task {
    return new Task({
      name: raw.name,
      description: raw.description,
      dueDate: raw.due_date,
      category: CategoryMapper.toDomain(raw.category),
      users: raw.users_tasks.map(ut => UserMapper.toDomain(ut.user)),
      comments: raw.comments.map(CommentMapper.toDomain),
      subtasks: raw.subtasks.map(SubtaskMapper.toDomain)
    }, raw.id)
  }

  static toPersistenceForCreate(domain: Task): PersistenceTaskForCreate {
    return {
      id: domain.id,
      name: domain.name,
      description: domain.description,
      due_date: domain.dueDate,
      categoryId: domain.category.id,
      users_tasks: domain.users.map(user => ({
        user: user
      }))
    }
  }

  static toPersistenceForUpdate(domain: Task): PersistenceTaskForUpdate {
    return {
      id: domain.id,
      name: domain.name,
      description: domain.description,
      due_date: domain.dueDate,
      categoryId: domain.category.id,
      users_tasks: domain.users.map(user => ({
        user: user
      }))
    }
  }
}