import { GetTaskByIdUseCase } from '@/application/use-cases/task/get-by-id/use-case'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { GetTaskByIdController } from '@/presentation/controllers/task/get-by-id'

export const makeGetTaskByIdController = () => {
  const taskRepo = new PrismaTaskRepository()
  const useCase = new GetTaskByIdUseCase(taskRepo)
  return new GetTaskByIdController(useCase)
}