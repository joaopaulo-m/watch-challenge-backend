import { describe, beforeEach, it, expect } from 'vitest'

import { DeleteSubtaskUseCase } from '@/application/use-cases/subtask/delete/use-case'
import { InMemorySubtaskRepository } from '__tests__/repositories/in-memory-subtask'
import { makeSubtask } from '__tests__/factories/entities/subtask'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('DeleteSubtaskUseCase', () => {
  let subtaskRepository: InMemorySubtaskRepository
  let sut: DeleteSubtaskUseCase

  beforeEach(() => {
    subtaskRepository = new InMemorySubtaskRepository()
    sut = new DeleteSubtaskUseCase(subtaskRepository)
  })

  it('should be able to delete subtask', async () => {
    const subtask = makeSubtask()
    subtaskRepository.subtasks.push(subtask)

    await sut.execute(subtask.id)

    expect(subtaskRepository.subtasks).toHaveLength(0)
  })

  it('should throw if subtask not found by id', async () => {
    const subtask = makeSubtask()
    subtaskRepository.subtasks.push(subtask)

    await expect(
      sut.execute('invalid-subtask-id')
    ).rejects.toThrow(new NotFoundError('Subtask'))
  })
})