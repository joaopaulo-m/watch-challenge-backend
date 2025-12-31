import { describe, beforeEach, it, expect } from 'vitest'

import { ToggleSubtaskCompleteUseCase } from '@/application/use-cases/subtask/toggle-complete/use-case'
import { InMemorySubtaskRepository } from '__tests__/repositories/in-memory-subtask'
import { makeSubtask } from '__tests__/factories/entities/subtask'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('ToggleSubtaskCompleteUseCase', () => {
  let subtaskRepository: InMemorySubtaskRepository
  let sut: ToggleSubtaskCompleteUseCase

  beforeEach(() => {
    subtaskRepository = new InMemorySubtaskRepository()
    sut = new ToggleSubtaskCompleteUseCase(subtaskRepository)
  })

  it('should be able to toggle subtask complete', async () => {
    const subtask = makeSubtask({ isCompleted: false })
    subtaskRepository.subtasks.push(subtask)

    await sut.execute(subtask.id)

    expect(subtaskRepository.subtasks[0]?.isCompleted).toBe(true)
  })

  it('should throw if subtask not found by id', async () => {
    const subtask = makeSubtask({ isCompleted: false })
    subtaskRepository.subtasks.push(subtask)

    await expect(
      sut.execute('invalid-subtask-id')
    ).rejects.toThrow(new NotFoundError('Subtask'))
  })
})