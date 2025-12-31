import { describe, beforeEach, it, expect } from 'vitest'

import { CreateCommentUseCase } from '@/application/use-cases/comment/create/use-case'
import { InMemoryCommentRepository } from '__tests__/repositories/in-memory-comment'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { makeTask } from '__tests__/factories/entities/task'
import { makeUser } from '__tests__/factories/entities/user'
import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { Comment } from '@/domain/entities/comment'
import { NotFoundError, UnauthorizedError } from '@/shared/errors/domain-errors'

describe('CreateCommentUseCase', () => {
  let commentRepository: InMemoryCommentRepository
  let userRepository: InMemoryUserRepository
  let taskRepository: InMemoryTaskRepository
  let sut: CreateCommentUseCase

  beforeEach(() => {
    commentRepository = new InMemoryCommentRepository()
    userRepository = new InMemoryUserRepository()
    taskRepository = new InMemoryTaskRepository()
    sut = new CreateCommentUseCase(commentRepository, userRepository, taskRepository)
  })

  it('should be able to create comment', async () => {
    const user = makeUser()
    const task = makeTask({ users: [user] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    const result = await sut.execute({
      taskId: task.id,
      userId: user.id,
      content: 'We need to finish at least until next week'
    })

    expect(result).toBeInstanceOf(Comment)
    expect(result.taskId).toBe(task.id)
    expect(result.userId).toBe(user.id)
    expect(result.content).toBe('We need to finish at least until next week')
    expect(commentRepository.comments).toHaveLength(1)
  })

  it('should throw if user not found by id', async () => {
    const user = makeUser()
    const task = makeTask({ users: [user] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        userId: 'invalid-user-id',
        taskId: task.id,
        content: 'We need to finish at least until next week'
      })
    ).rejects.toThrow(new NotFoundError('User'))
  })

  it('should throw if task not found by id', async () => {
    const user = makeUser()
    const task = makeTask({ users: [user] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        userId: user.id,
        taskId: 'invalid-task-id',
        content: 'We need to finish at least until next week'
      })
    ).rejects.toThrow(new NotFoundError('Task'))
  })

  it('should throw if user is not assigned to task', async () => {
    const user = makeUser()
    const task = makeTask({ users: [] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        userId: user.id,
        taskId: task.id,
        content: 'We need to finish at least until next week'
      })
    ).rejects.toThrow(UnauthorizedError)
  })
})