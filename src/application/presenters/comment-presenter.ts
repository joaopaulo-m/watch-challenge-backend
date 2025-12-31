import type { Comment } from '@/domain/entities/comment'

export interface CommentOutputDTO {
  id: string
  user_id: string
  content: string
  created_at: Date
}

export class CommentPresenter {
  static toDTO(comment: Comment): CommentOutputDTO {
    return {
      id: comment.id,
      user_id: comment.userId,
      content: comment.content,
      created_at: comment.createdAt
    }
  }
}