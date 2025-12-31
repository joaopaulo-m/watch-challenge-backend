import { describe, beforeEach, it, expect } from 'vitest'

import { DeleteCommentUseCase } from '@/application/use-cases/comment/delete/use-case'
import { makeComment } from '__tests__/factories/entities/comment'
import { makeUser } from '__tests__/factories/entities/user'
import { InMemoryCommentRepository } from '__tests__/repositories/in-memory-comment'
import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { NotFoundError, UnauthorizedError } from '@/shared/errors/domain-errors'

describe('DeleteCommentUseCase', () => {
  let commentRepository: InMemoryCommentRepository
  let userRepository: InMemoryUserRepository
  let sut: DeleteCommentUseCase

  beforeEach(() => {
    commentRepository = new InMemoryCommentRepository()
    userRepository = new InMemoryUserRepository()
    sut = new DeleteCommentUseCase(commentRepository, userRepository)
  })

  it('should be able to delete comment', async () => {
    const user = makeUser()
    const comment = makeComment({ userId: user.id })
    userRepository.users.push(user)
    commentRepository.comments.push(comment)

    await sut.execute({
      userId: user.id,
      commentId: comment.id
    })

    expect(commentRepository.comments).toHaveLength(0)
  })

  it('should throw if user not found by id', async () => {
    const user = makeUser()
    const comment = makeComment({ userId: user.id })
    userRepository.users.push(user)
    commentRepository.comments.push(comment)

    await expect(
      sut.execute({
        userId: 'invalid-user-id',
        commentId: comment.id
      })
    ).rejects.toThrow(new NotFoundError('User'))
  })

  it('should throw if comment not found by id', async () => {
    const user = makeUser()
    const comment = makeComment({ userId: user.id })
    userRepository.users.push(user)
    commentRepository.comments.push(comment)

    await expect(
      sut.execute({
        userId: user.id,
        commentId: 'invalid-comment-id'
      })
    ).rejects.toThrow(new NotFoundError('Comment'))
  })

  it('should throw if is not a user comment', async () => {
    const user = makeUser()
    const comment = makeComment()
    userRepository.users.push(user)
    commentRepository.comments.push(comment)

    await expect(
      sut.execute({
        userId: user.id,
        commentId: comment.id
      })
    ).rejects.toThrow(UnauthorizedError)
  })
})