import type { ISubtaskRepository } from '@/domain/repositories/subtask-repository'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class DeleteSubtaskUseCase {
  constructor(
    private readonly subtaskRepo: ISubtaskRepository
  ) {}

  async execute(subtaskId: string): Promise<void> {
    const subtask = await this.subtaskRepo.findById(subtaskId)

    if (!subtask) {
      throw new NotFoundError('Subtask')
    }

    await this.subtaskRepo.delete(subtaskId)
    return void 0
  }
}