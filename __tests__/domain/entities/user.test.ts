import { describe, it, expect } from 'vitest'

import { User } from '@/domain/entities/user'
import { ValidationError } from '@/shared/errors/domain-errors'

describe('User', () => {
  it('should be able to create user with valid name', () => {
    const user = new User({
      name: 'John Doe',
      email: 'john@email.com',
      password: 'secret'
    })

    expect(user.name).toBe('John Doe')
  })

  it('should throw when name is invalid', () => {
    expect(() => {
      new User({
        name: 'J',
        email: 'john@email.com',
        password: 'secret'
      })
    }).toThrow(new ValidationError('Invalid name'))
  })

  it('should be able to create user with valid email', () => {
    const user = new User({
      name: 'John Doe',
      email: 'john@email.com',
      password: 'secret'
    })

    expect(user.email).toBe('john@email.com')
  })

  it('should throw when email is invalid', () => {
    expect(() => {
      new User({
        name: 'John Doe',
        email: 'johnemail.com',
        password: 'secret'
      })
    }).toThrow(new ValidationError('Invalid e-mail'))
  })

  it('should be able to create user with valid password', () => {
    const user = new User({
      name: 'John Doe',
      email: 'john@email.com',
      password: 'secret'
    })

    expect(user.password).toBe('secret')
  })

  it('should throw when password is invalid', () => {
    expect(() => {
      new User({
        name: 'John Doe',
        email: 'john@email.com',
        password: '0000'
      })
    }).toThrow(new ValidationError('Password too weak'))
  })
})