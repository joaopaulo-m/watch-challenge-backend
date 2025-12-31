import type { ICommentRepository } from '@/domain/repositories/comment-repository'
import type { DeleteCommentInputDTO } from './dto'
import type { IUserRepository } from '@/domain/repositories/user-repository'
import { NotFoundError, UnauthorizedError } from '@/shared/errors/domain-errors'

export class DeleteCommentUseCase {
  constructor(
    private readonly commentRepo: ICommentRepository,
    private readonly userRepo: IUserRepository
  ) {}

  async execute(props: DeleteCommentInputDTO): Promise<void> {
    const user = await this.userRepo.findById(props.userId)

    if (!user) {
      throw new NotFoundError('User')
    }

    const comment = await this.commentRepo.findById(props.commentId)

    if (!comment) {
      throw new NotFoundError('Comment')
    }

    if (comment.userId !== user.id) {
      throw new UnauthorizedError()
    }

    await this.commentRepo.delete(props.commentId)
    return void 0
  }
}