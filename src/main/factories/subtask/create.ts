import { CreateSubtaskUseCase } from '@/application/use-cases/subtask/create/use-case'
import { PrismaSubtaskRepository } from '@/infrastructure/database/repositories/subtask'
import { PrismaTaskRepository } from '@/infrastructure/database/repositories/task'
import { CreateSubtaskController } from '@/presentation/controllers/subtask/create'

export const makeCreateSubtaskController = () => {
  const subtaskRepo = new PrismaSubtaskRepository()
  const taskRepo = new PrismaTaskRepository()
  const useCase = new CreateSubtaskUseCase(subtaskRepo, taskRepo)
  return new CreateSubtaskController(useCase)
}