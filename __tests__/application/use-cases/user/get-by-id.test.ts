import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { GetUserByIdUseCase } from '@/application/use-cases/user/get-by-id/use-case'
import { makeUser } from '__tests__/factories/entities/user'
import { User } from '@/domain/entities/user'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('GetUserByIdUseCase', () => {
  let userRepository: InMemoryUserRepository
  let sut: GetUserByIdUseCase

  beforeEach(() => {
    userRepository = new InMemoryUserRepository()
    sut = new GetUserByIdUseCase(userRepository)
  })

  it('should be able to get user by id', async () => {
    const user = makeUser()
    userRepository.users.push(user)

    const result = await sut.execute(user.id)

    expect(result).toBeInstanceOf(User)
    expect(result.id).toBe(user.id)
    expect(result.name).toBe(user.name)
    expect(result.email).toBe(user.email)
    expect(result.password).toBe(user.password)
  })

  it('should throw if user not found by id', async () => {
    const user = makeUser()
    userRepository.users.push(user)

    await expect(
      sut.execute('invalid-user-id')
    ).rejects.toThrow(new NotFoundError('User'))
  })
})