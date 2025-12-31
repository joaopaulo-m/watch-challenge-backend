import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { UpdateTaskInputDTO, UpdateTaskOutputDTO } from './dto'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class UpdateTaskUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository,
    private readonly categoryRepo: ICategoryRepository
  ) {}

  async execute(props: UpdateTaskInputDTO): Promise<UpdateTaskOutputDTO> {
    const task = await this.taskRepo.findById(props.taskId)

    if (!task) {
      throw new NotFoundError('Task')
    }

    if (props.name) {
      task.updateName(props.name)
    }

    if (props.description) {
      task.updateDescription(props.description)
    }

    if (props.dueDate) {
      task.updateDueDate(props.dueDate)
    }

    if (props.categoryId) {
      const category = await this.categoryRepo.findById(props.categoryId)

      if (!category) {
        throw new NotFoundError('Category')
      }

      task.updateCategory(category)
    }

    await this.taskRepo.update(task)
    return task
  }
}