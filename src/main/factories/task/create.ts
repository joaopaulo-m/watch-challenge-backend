import { CreateTaskUseCase } from '@/application/use-cases/task/create/use-case'
import { PrismaCategoryRepository } from '@/infrastructure/database/repositories/category'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { CreateTaskController } from '@/presentation/controllers/task/create'

export const makeCreateTaskController = () => {
  const taskRepo = new PrismaTaskRepository()
  const categoryRepo = new PrismaCategoryRepository()
  const useCase = new CreateTaskUseCase(taskRepo, categoryRepo)
  return new CreateTaskController(useCase)
}