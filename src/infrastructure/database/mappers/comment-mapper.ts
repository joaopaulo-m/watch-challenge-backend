import { Comment } from '@/domain/entities/comment'

export type PersistenceComment = {
  id: string
  task_id: string
  user_id: string
  content: string
  created_at: Date
}

export class CommentMapper {
  static toDomain(raw: PersistenceComment): Comment {
    return new Comment({
      userId: raw.user_id,
      taskId: raw.task_id,
      content: raw.content,
      createdAt: raw.created_at
    }, raw.id)
  }

  static toPersistence(domain: Comment): PersistenceComment {
    return {
      id: domain.id,
      task_id: domain.taskId,
      user_id: domain.userId,
      content: domain.content,
      created_at: domain.createdAt
    }
  }
}