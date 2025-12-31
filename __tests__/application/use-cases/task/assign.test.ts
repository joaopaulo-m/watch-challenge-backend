import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { AssignTaskUseCase } from '@/application/use-cases/task/assign/use-case'
import { makeUser } from '__tests__/factories/entities/user'
import { makeTask } from '__tests__/factories/entities/task'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('AssignTaskUseCase', () => {
  let taskRepository: InMemoryTaskRepository
  let userRepository: InMemoryUserRepository
  let sut: AssignTaskUseCase

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository()
    userRepository = new InMemoryUserRepository()
    sut = new AssignTaskUseCase(taskRepository, userRepository)
  })

  it('should be able to assign user to task', async () => {
    const user = makeUser()
    const task = makeTask()
    userRepository.users.push(user)
    taskRepository.tasks.push(task)

    await sut.execute({
      taskId: task.id,
      userId: user.id
    })

    expect(taskRepository.tasks[0]?.users).toHaveLength(1)
    expect(taskRepository.tasks[0]?.users[0]?.id).toBe(user.id)
  })

  it('should throw if task not found by id', async () => {
    const user = makeUser()
    const task = makeTask()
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
    const task = makeTask()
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