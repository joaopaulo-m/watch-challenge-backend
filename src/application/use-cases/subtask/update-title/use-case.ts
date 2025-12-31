import type { ISubtaskRepository } from '@/domain/repositories/subtask-repository'
import type { UpdateSubtaskTitleInputDTO, UpdateSubtaskTitleOutputDTO } from './dto'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class UpdateSubtaskTitleUseCase {
  constructor(
    private readonly subtaskRepo: ISubtaskRepository
  ) {}

  async execute(props: UpdateSubtaskTitleInputDTO): Promise<UpdateSubtaskTitleOutputDTO> {
    const subtask = await this.subtaskRepo.findById(props.subtaskId)

    if (!subtask) {
      throw new NotFoundError('Subtask')
    }

    subtask.updateTitle(props.title)
    await this.subtaskRepo.update(subtask)

    return subtask
  }
}