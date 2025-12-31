import { CreateCommentUseCase } from '@/application/use-cases/comment/create/use-case'
import { PrismaCommentRepository } from '@/infrastructure/database/repositories/comment'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { CreateCommentController } from '@/presentation/controllers/comment/create'

export const makeCreateCommentController = () => {
  const commentRepo = new PrismaCommentRepository()
  const userRepo = new PrismaUserRepository()
  const taskRepo = new PrismaTaskRepository()
  const useCase = new CreateCommentUseCase(
    commentRepo,
    userRepo,
    taskRepo
  )
  return new CreateCommentController(useCase)
}