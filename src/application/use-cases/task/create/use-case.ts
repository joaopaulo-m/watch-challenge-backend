import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { CreateTaskInputDTO, CreateTaskOutputDTO } from './dto'
import { Task } from '@/domain/entities/task'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class CreateTaskUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository,
    private readonly categoryRepo: ICategoryRepository
  ) {}

  async execute(props: CreateTaskInputDTO): Promise<CreateTaskOutputDTO> {
    const category = await this.categoryRepo.findById(props.categoryId)

    if (!category) {
      throw new NotFoundError('Category')
    }

    const task = new Task({
      name: props.name,
      description: props.description,
      dueDate: props.dueDate,
      category,
      users: [],
      comments: [],
      subtasks: []
    })

    await this.taskRepo.create(task)
    return task
  }
}