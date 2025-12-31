import type { ISubtaskRepository } from '@/domain/repositories/subtask-repository'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class ToggleSubtaskCompleteUseCase {
  constructor(
    private readonly subtaskRepo: ISubtaskRepository
  ) {}

  async execute(subtaskId: string): Promise<void> {
    const subtask = await this.subtaskRepo.findById(subtaskId)

    if (!subtask) {
      throw new NotFoundError('Subtask')
    }

    subtask.toggleIsCompleted()
    await this.subtaskRepo.update(subtask)

    return void 0
  }
}