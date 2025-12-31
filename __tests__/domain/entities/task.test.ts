import { describe, it, expect } from 'vitest'

import { Task } from '@/domain/entities/task'
import { makeCategory } from '__tests__/factories/entities/category'
import { makeUser } from '__tests__/factories/entities/user'
import { ValidationError } from '@/shared/errors/domain-errors'

describe('Task', () => {
  it('should be able to create task with valid name', () => {
    const task = new Task({
      name: 'New application feature',
      description: 'Create the new application feature',
      dueDate: new Date(),
      category: makeCategory(),
      users: [makeUser()],
      subtasks: [],
      comments: []
    })

    expect(task.name).toBe('New application feature')
  })

  it('should throw if name is invalid', () => {
    expect(() => {
      new Task({
        name: 'a',
        description: 'Create the new application feature',
        dueDate: new Date(),
        category: makeCategory(),
        users: [makeUser()],
        subtasks: [],
        comments: []
      })
    }).toThrow(new ValidationError('Name too short'))
  })

  it('should be able to create task with valid description', () => {
    const task = new Task({
      name: 'New application feature',
      description: 'Create the new application feature',
      dueDate: new Date(),
      category: makeCategory(),
      users: [makeUser()],
      subtasks: [],
      comments: []
    })

    expect(task.description).toBe('Create the new application feature')
  })

  it('should throw if description is invalid', () => {
    expect(() => {
      new Task({
        name: 'New application feature',
        description: 'a',
        dueDate: new Date(),
        category: makeCategory(),
        users: [makeUser()],
        subtasks: [],
        comments: []
      })
    }).toThrow(new ValidationError('Description too short'))
  })

  it('should be able to create task with valid users', () => {
    const user = makeUser()
    const task = new Task({
      name: 'New application feature',
      description: 'Create the new application feature',
      dueDate: new Date(),
      category: makeCategory(),
      users: [user],
      subtasks: [],
      comments: []
    })

    expect(task.users[0]).toBe(user)
  })

  it('should throw if task has duplicate users', () => {
    expect(() => {
      const user = makeUser()
      new Task({
        name: 'New application feature',
        description: 'Create the new application feature',
        dueDate: new Date(),
        category: makeCategory(),
        users: [user, user],
        subtasks: [],
        comments: []
      })
    }).toThrow(new ValidationError('Duplicated users'))
  })
})