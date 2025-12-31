import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { IUserRepository } from '@/domain/repositories/user-repository'
import type { AssignTaskInputDTO } from './dto'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class AssignTaskUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository,
    private readonly userRepo: IUserRepository
  ) {}

  async execute(props: AssignTaskInputDTO): Promise<void> {
    const task = await this.taskRepo.findById(props.taskId)

    if (!task) {
      throw new NotFoundError('Task')
    }

    const user = await this.userRepo.findById(props.userId)

    if (!user) {
      throw new NotFoundError('User')
    }

    task.addUser(user)
    await this.taskRepo.update(task)

    return void 0
  }
}