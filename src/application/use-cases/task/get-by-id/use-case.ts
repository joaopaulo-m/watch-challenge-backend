import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { GetTaskByIdOutputDTO } from './dto'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class GetTaskByIdUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository
  ) {}

  async execute(id: string): Promise<GetTaskByIdOutputDTO> {
    const task = await this.taskRepo.findById(id)

    if (!task) {
      throw new NotFoundError('Task')
    }

    return task
  }
}