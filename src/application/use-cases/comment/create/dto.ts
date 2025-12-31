import type { Comment } from '@/domain/entities/comment'

export interface CreateCommentInputDTO {
  taskId: string
  userId: string
  content: string
}

export type CreateCommentOutputDTO = Comment