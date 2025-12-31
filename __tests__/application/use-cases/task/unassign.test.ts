import { describe, beforeEach, it, expect } from 'vitest'

import { UnassignTaskUseCase } from '@/application/use-cases/task/unassign/use-case'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { makeUser } from '__tests__/factories/entities/user'
import { makeTask } from '__tests__/factories/entities/task'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('UnassignTaskUseCase', () => {
  let taskRepository: InMemoryTaskRepository
  let userRepository: InMemoryUserRepository
  let sut: UnassignTaskUseCase

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository()
    userRepository = new InMemoryUserRepository()
    sut = new UnassignTaskUseCase(taskRepository, userRepository)
  })

  it('should be able to unassign user from task', async () => {
    const user = makeUser()
    const task = makeTask({ users: [user] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await sut.execute({
      taskId: task.id,
      userId: user.id
    })

    expect(taskRepository.tasks[0]?.users).toHaveLength(0)
  })

  it('should throw if task not found by id', async () => {
    const user = makeUser()
    const task = makeTask({ users: [user] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        taskId: 'invalid-task-id',
        userId: user.id
      })
    ).rejects.toThrow(new NotFoundError('Task'))
  })

  it('should throw if user not found by id', async () => {
    const user = makeUser()
    const task = makeTask({ users: [user] })
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        taskId: task.id,
        userId: 'invalid-user-id'
      })
    ).rejects.toThrow(new NotFoundError('User'))
  })
})