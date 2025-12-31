import { describe, beforeEach, it, expect } from 'vitest'

import { UpdateSubtaskTitleUseCase } from '@/application/use-cases/subtask/update-title/use-case'
import { InMemorySubtaskRepository } from '__tests__/repositories/in-memory-subtask'
import { makeSubtask } from '__tests__/factories/entities/subtask'
import { Subtask } from '@/domain/entities/subtask'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('UpdateSubtaskTitleUseCase', () => {
  let subtaskRepository: InMemorySubtaskRepository
  let sut: UpdateSubtaskTitleUseCase

  beforeEach(() => {
    subtaskRepository = new InMemorySubtaskRepository()
    sut = new UpdateSubtaskTitleUseCase(subtaskRepository)
  })

  it('should be able to update subtask title', async () => {
    const subtask = makeSubtask({ title: 'Old title' })
    subtaskRepository.subtasks.push(subtask)

    const result = await sut.execute({
      subtaskId: subtask.id,
      title: 'New title'
    })

    expect(result).toBeInstanceOf(Subtask)
    expect(result.title).toBe('New title')
    expect(subtaskRepository.subtasks[0]?.title).toBe('New title')
  })

  it('should throw if subtask not found by id', async () => {
    const subtask = makeSubtask({ title: 'Old title' })
    subtaskRepository.subtasks.push(subtask)

    await expect(
      sut.execute({
        subtaskId: 'invalid-subtask-id',
        title: 'New title'
      })
    ).rejects.toThrow(new NotFoundError('Subtask'))
  })
})