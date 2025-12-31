import type { ICommentRepository } from '@/domain/repositories/comment-repository'
import type { ITaskRepository } from '@/domain/repositories/task-repository'
import type { CreateCommentInputDTO, CreateCommentOutputDTO } from './dto'
import type { IUserRepository } from '@/domain/repositories/user-repository'
import { Comment } from '@/domain/entities/comment'
import { NotFoundError, UnauthorizedError } from '@/shared/errors/domain-errors'

export class CreateCommentUseCase {
  constructor(
    private readonly commentRepo: ICommentRepository,
    private readonly userRepo: IUserRepository,
    private readonly taskRepo: ITaskRepository
  ){}

  async execute(props: CreateCommentInputDTO): Promise<CreateCommentOutputDTO> {
    const user = await this.userRepo.findById(props.userId)
    
    if (!user) {
      throw new NotFoundError('User')
    }

    const task = await this.taskRepo.findById(props.taskId)

    if (!task) {
      throw new NotFoundError('Task')
    }

    if (!task.users.some(user => user.id === props.userId)) {
      throw new UnauthorizedError()
    }

    const comment = new Comment({
      taskId: props.taskId,
      userId: props.userId,
      content: props.content,
      createdAt: new Date()
    })

    await this.commentRepo.create(comment)
    return comment
  }
}