import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { UpdateUserUseCase } from '@/application/use-cases/user/update/use-case'
import { makeUser } from '__tests__/factories/entities/user'
import { AlreadyExistsError, NotFoundError } from '@/shared/errors/domain-errors'

describe('UpdateUserUseCase', () => {
  let userRepository: InMemoryUserRepository
  let sut: UpdateUserUseCase

  beforeEach(() => {
    userRepository = new InMemoryUserRepository()
    sut = new UpdateUserUseCase(userRepository)
  })

  it('should be able to update user name', async () => {
    const user = makeUser({ name: 'Joe Doe' })
    userRepository.users.push(user)

    const result = await sut.execute({
      userId: user.id,
      name: 'John Doe'
    })

    expect(result.name).toBe('John Doe')
    expect(userRepository.users[0]?.name).toBe('John Doe')
  })

  it('should be able to update user email', async () => {
    const user = makeUser({ email: 'joe@doe.com' })
    userRepository.users.push(user)

    const result = await sut.execute({
      userId: user.id,
      email: 'john@doe.com'
    })

    expect(result.email).toBe('john@doe.com')
    expect(userRepository.users[0]?.email).toBe('john@doe.com')
  })

  it('should throw if user not found by id', async () => {
    const user = makeUser()
    userRepository.users.push(user)

    await expect(
      sut.execute({
        userId: 'invalid-user-id'
      })
    ).rejects.toThrow(new NotFoundError('User'))
  })

  it('should throw if user email already in use', async () => {
    const emailUser = makeUser({ email: 'taken@email.com' })
    const user = makeUser({ email: 'not@taken.com' })
    userRepository.users.push(emailUser, user)

    await expect(
      sut.execute({
        userId: user.id,
        email: 'taken@email.com'
      })
    ).rejects.toThrow(new AlreadyExistsError('User'))
  })
})