import { describe, beforeEach, it, expect } from 'vitest'

import { GetTaskByIdUseCase } from '@/application/use-cases/task/get-by-id/use-case'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { makeTask } from '__tests__/factories/entities/task'
import { Task } from '@/domain/entities/task'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('GetTaskByIdUseCase', () => {
  let taskRepository: InMemoryTaskRepository
  let sut: GetTaskByIdUseCase

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository()
    sut = new GetTaskByIdUseCase(taskRepository)
  })

  it('should be able to get task by id', async () => {
    const task = makeTask()
    taskRepository.tasks.push(task)

    const result = await sut.execute(task.id)

    expect(result).toBeInstanceOf(Task)
    expect(result.id).toBe(task.id)
    expect(result.name).toBe(task.name)
    expect(result.description).toBe(task.description)
    expect(result.dueDate).toBe(task.dueDate)
    expect(result.category.id).toBe(task.category.id)
  })

  it('should throw if task not found by id', async () => {
    const task = makeTask()
    taskRepository.tasks.push(task)

    await expect(
      sut.execute('invalid-task-id')
    ).rejects.toThrow(new NotFoundError('Task'))
  })
})