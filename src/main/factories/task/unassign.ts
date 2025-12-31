import { UnassignTaskUseCase } from '@/application/use-cases/task/unassign/use-case'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { UnassignTaskController } from '@/presentation/controllers/task/unassign'

export const makeUnassignTaskController = () => {
  const taskRepo = new PrismaTaskRepository()
  const userRepo = new PrismaUserRepository()
  const useCase = new UnassignTaskUseCase(taskRepo, userRepo)
  return new UnassignTaskController(useCase)
}