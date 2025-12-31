import { DeleteSubtaskUseCase } from '@/application/use-cases/subtask/delete/use-case'
import { PrismaSubtaskRepository } from '@/infrastructure/database/repositories/subtask'
import { DeleteSubtaskController } from '@/presentation/controllers/subtask/delete'

export const makeDeleteSubtaskController = () => {
  const subtaskRepo = new PrismaSubtaskRepository()
  const useCase = new DeleteSubtaskUseCase(subtaskRepo)
  return new DeleteSubtaskController(useCase)
}