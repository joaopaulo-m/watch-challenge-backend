import { ToggleSubtaskCompleteUseCase } from '@/application/use-cases/subtask/toggle-complete/use-case'
import { PrismaSubtaskRepository } from '@/infrastructure/database/repositories/subtask'
import { ToggleSubtaskCompleteController } from '@/presentation/controllers/subtask/toggle-complete'

export const makeToggleSubtaskCompleteController = () => {
  const subtaskRepo = new PrismaSubtaskRepository()
  const useCase = new ToggleSubtaskCompleteUseCase(subtaskRepo)
  return new ToggleSubtaskCompleteController(useCase)
}