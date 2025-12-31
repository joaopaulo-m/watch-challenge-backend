import { describe, beforeEach, it, expect } from 'vitest'

import { DeleteTaskUseCase } from '@/application/use-cases/task/delete/use-case'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { makeTask } from '__tests__/factories/entities/task'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('DeleteTaskUseCase', () => {
  let taskRepository: InMemoryTaskRepository
  let sut: DeleteTaskUseCase

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository()
    sut = new DeleteTaskUseCase(taskRepository)
  })

  it('should be able to delete task', async () => {
    const task = makeTask()
    taskRepository.tasks.push(task)

    await sut.execute(task.id)

    expect(taskRepository.tasks).toHaveLength(0)
  })

  it('should throw if task not found by id', async () => {
    const task = makeTask()
    taskRepository.tasks.push(task)

    await expect(
      sut.execute('invalid-task-id')
    ).rejects.toThrow(new NotFoundError('Task'))
  })
})