import { describe, it, expect } from 'vitest'

import { ValidationError } from '@/shared/errors/domain-errors'
import { Subtask } from '@/domain/entities/subtask'
import { EXAMPLE_UUID } from '@/shared/utils/is-uuid'

describe('Subtask', () => {
  it('should be able to create subtask with valid taskId', () => {
    const subtask = new Subtask({
      taskId: EXAMPLE_UUID,
      title: 'Create new campaign',
      isCompleted: false
    })

    expect(subtask.taskId).toBe(EXAMPLE_UUID)
  })

  it('should throw if subtask taskId is invalid', () => {
    expect(() => {
      new Subtask({
        taskId: 'invalid-task-id',
        title: 'Create new campaign',
        isCompleted: false
      })
    }).toThrow(new ValidationError('Invalid task'))
  })

  it('should be able to create subtask with valid title', () => {
    const subtask = new Subtask({
      taskId: EXAMPLE_UUID,
      title: 'Create new campaign',
      isCompleted: false
    })

    expect(subtask.title).toBe('Create new campaign')
  })

  it('should throw if subtask title is invalid', () => {
    expect(() => {
      new Subtask({
        taskId: EXAMPLE_UUID,
        title: 'a',
        isCompleted: false
      })
    }).toThrow(new ValidationError('Title too short'))
  })
})