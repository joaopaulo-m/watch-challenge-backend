import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { FetchTasksOutputDTO } from './dto'

export class FetchTasksUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository
  ) {}

  async execute(): Promise<FetchTasksOutputDTO> {
    const tasks = await this.taskRepo.findAll()

    return tasks
  }
}