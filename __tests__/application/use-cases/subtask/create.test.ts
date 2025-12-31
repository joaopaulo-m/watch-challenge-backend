import { describe, beforeEach, it, expect } from 'vitest'

import { CreateSubtaskUseCase } from '@/application/use-cases/subtask/create/use-case'
import { InMemorySubtaskRepository } from '__tests__/repositories/in-memory-subtask'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { makeTask } from '__tests__/factories/entities/task'
import { Subtask } from '@/domain/entities/subtask'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('CreateSubtaskUseCas', () => {
  let subtaskRepository: InMemorySubtaskRepository
  let taskRepository: InMemoryTaskRepository
  let sut: CreateSubtaskUseCase

  beforeEach(() => {
    subtaskRepository = new InMemorySubtaskRepository()
    taskRepository = new InMemoryTaskRepository()
    sut = new CreateSubtaskUseCase(subtaskRepository, taskRepository)
  })

  it('should be able to create subtask', async () => {
    const task = makeTask()
    taskRepository.tasks.push(task)

    const result = await sut.execute({
      taskId: task.id,
      title: 'Create application campaigns'
    })

    expect(result).toBeInstanceOf(Subtask)
    expect(result.taskId).toBe(task.id)
    expect(result.title).toBe('Create application campaigns')
    expect(result.isCompleted).toBe(false)
    expect(subtaskRepository.subtasks).toHaveLength(1)
  })

  it('should throw if task not found by id', async () => {
    const task = makeTask()
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        taskId: 'invalid-task-id',
        title: 'Create application campaigns'
      })
    ).rejects.toThrow(new NotFoundError('Task'))
  })
})