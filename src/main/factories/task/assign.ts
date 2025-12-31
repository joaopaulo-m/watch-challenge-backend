import { AssignTaskUseCase } from '@/application/use-cases/task/assign/use-case'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { AssignTaskController } from '@/presentation/controllers/task/assign'

export const makeAssignTaskController = () => {
  const taskRepo = new PrismaTaskRepository()
  const userRepo = new PrismaUserRepository()
  const useCase = new AssignTaskUseCase(
    taskRepo,
    userRepo
  )
  return new AssignTaskController(useCase)
}