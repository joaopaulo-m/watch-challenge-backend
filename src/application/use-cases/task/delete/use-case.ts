import type { ITaskRepository } from '@/domain/repositories/task-repository'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class DeleteTaskUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository
  ) {}

  async execute(id: string): Promise<void> {
    const task = await this.taskRepo.findById(id)

    if (!task) {
      throw new NotFoundError('Task')
    }

    await this.taskRepo.delete(id)
    return void 0
  }
}