import { FetchTasksUseCase } from '@/application/use-cases/task/fetch/use-case'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { FetchTaskController } from '@/presentation/controllers/task/fetch'

export const makeFetchTasksController = () => {
  const taskRepo = new PrismaTaskRepository()
  const useCase = new FetchTasksUseCase(taskRepo)
  return new FetchTaskController(useCase)
}