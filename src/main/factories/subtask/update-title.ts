import { UpdateSubtaskTitleUseCase } from '@/application/use-cases/subtask/update-title/use-case'
import { PrismaSubtaskRepository } from '@/infrastructure/database/repositories/subtask'
import { UpdateSubtaskTitleController } from '@/presentation/controllers/subtask/update-title'

export const makeUpdateSubtaskTitleController = () => {
  const subtaskRepo = new PrismaSubtaskRepository()
  const useCase = new UpdateSubtaskTitleUseCase(subtaskRepo)
  return new UpdateSubtaskTitleController(useCase)
}