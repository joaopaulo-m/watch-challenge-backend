import type { ISubtaskRepository } from '@/domain/repositories/subtask-repository'
import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { CreateSubtaskInputDTO, CreateSubtaskOutputDTO } from './dto'
import { Subtask } from '@/domain/entities/subtask'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class CreateSubtaskUseCase {
  constructor(
    private readonly subtaskRepo: ISubtaskRepository,
    private readonly taskRepo: ITaskRepository
  ) {}

  async execute(props: CreateSubtaskInputDTO): Promise<CreateSubtaskOutputDTO> {
    const task = await this.taskRepo.findById(props.taskId)

    if (!task) {
      throw new NotFoundError('Task')
    }

    const subtask = new Subtask({
      taskId: props.taskId,
      title: props.title,
      isCompleted: false
    })

    await this.subtaskRepo.create(subtask)
    return subtask
  }
}