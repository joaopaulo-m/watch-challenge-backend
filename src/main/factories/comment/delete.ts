import { DeleteCommentUseCase } from '@/application/use-cases/comment/delete/use-case'
import { PrismaCommentRepository } from '@/infrastructure/database/repositories/comment'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { DeleteCommentController } from '@/presentation/controllers/comment/delete'

export const makeDeleteCommentController = () => {
  const commentRepo = new PrismaCommentRepository()
  const userRepo = new PrismaUserRepository()
  const useCase = new DeleteCommentUseCase(commentRepo, userRepo)
  return new DeleteCommentController(useCase)
}