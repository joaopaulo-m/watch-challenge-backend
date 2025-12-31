import { UpdateTaskUseCase } from '@/application/use-cases/task/update/use-case'
import { PrismaCategoryRepository } from '@/infrastructure/database/repositories/category'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { UpdateTaskController } from '@/presentation/controllers/task/update'

export const makeUpdateTaskController = () => {
  const taskRepo = new PrismaTaskRepository()
  const categoryRepo = new PrismaCategoryRepository()
  const useCase = new UpdateTaskUseCase(taskRepo, categoryRepo)
  return new UpdateTaskController(useCase)
}