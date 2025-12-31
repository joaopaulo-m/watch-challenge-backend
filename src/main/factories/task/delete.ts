import { DeleteTaskUseCase } from '@/application/use-cases/task/delete/use-case'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { DeleteTaskController } from '@/presentation/controllers/task/delete'

export const makeDeleteTaskController = () => {
  const taskRepo = new PrismaTaskRepository()
  const useCase = new DeleteTaskUseCase(taskRepo)
  return new DeleteTaskController(useCase)
}