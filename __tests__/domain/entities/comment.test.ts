import { describe, it, expect } from 'vitest'

import { Comment } from '@/domain/entities/comment'
import { ValidationError } from '@/shared/errors/domain-errors'
import { EXAMPLE_UUID } from '@/shared/utils/is-uuid'

describe('Comment', () => {
  it('should be able to create comment with valid taskId', () => {
    const comment = new Comment({
      taskId: EXAMPLE_UUID,
      userId: EXAMPLE_UUID,
      content: 'Great task!',
      createdAt: new Date()
    })

    expect(comment.userId).toBe(EXAMPLE_UUID)
  })

  it('should throw if taskId is invalid', () => {
    expect(() => {
      new Comment({
        taskId: 'invalid-task-id',
        userId: EXAMPLE_UUID,
        content: 'Great task!',
        createdAt: new Date()
      })
    }).toThrow(new ValidationError('Invalid task'))
  })

  it('should be able to create comment with valid userId', () => {
    const comment = new Comment({
      taskId: EXAMPLE_UUID,
      userId: EXAMPLE_UUID,
      content: 'Great task!',
      createdAt: new Date()
    })

    expect(comment.userId).toBe(EXAMPLE_UUID)
  })

  it('should throw if userId is invalid', () => {
    expect(() => {
      new Comment({
        taskId: EXAMPLE_UUID,
        userId: 'invalid-user-id',
        content: 'Great task!',
        createdAt: new Date()
      })
    }).toThrow(new ValidationError('Invalid user'))
  })

  it('should be able to create comment with valid content', () => {
    const comment = new Comment({
      taskId: EXAMPLE_UUID,
      userId: EXAMPLE_UUID,
      content: 'Great task!',
      createdAt: new Date()
    })

    expect(comment.content).toBe('Great task!')
  })

  it('should throw if content is too short', () => {
    expect(() => {
      new Comment({
        taskId: EXAMPLE_UUID,
        userId: EXAMPLE_UUID,
        content: 'a',
        createdAt: new Date()
      })
    }).toThrow(new ValidationError('Content too short'))
  })

  it('should throw if content is too long', () => {
    expect(() => {
      new Comment({
        taskId: EXAMPLE_UUID,
        userId: EXAMPLE_UUID,
        content: ' '.repeat(90),
        createdAt: new Date()
      })
    }).toThrow(new ValidationError('Content too long'))
  })

  it('should be able to create comment with valid createdAt', () => {
    const commentCreatedAt = new Date()
    const comment = new Comment({
      taskId: EXAMPLE_UUID,
      userId: EXAMPLE_UUID,
      content: 'Great task!',
      createdAt: commentCreatedAt
    })

    expect(comment.createdAt).toBe(commentCreatedAt)
  })

  it('should throw if createdAt is pass now', () => {
    expect(() => {
      new Comment({
        taskId: EXAMPLE_UUID,
        userId: EXAMPLE_UUID,
        content: 'Great task!',
        createdAt: new Date(2099, 0, 1)
      })
    }).toThrow(new ValidationError('Invalid created at date'))
  })
})