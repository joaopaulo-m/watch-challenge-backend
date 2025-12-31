import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { DeleteUserUseCase } from '@/application/use-cases/user/delete/use-case'
import { makeUser } from '__tests__/factories/entities/user'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('DeleteUserUseCase', () => {
  let userRepository: InMemoryUserRepository
  let sut: DeleteUserUseCase

  beforeEach(() => {
    userRepository = new InMemoryUserRepository()
    sut = new DeleteUserUseCase(userRepository)
  })

  it('should be able to delete user', async () => {
    const user = makeUser()
    userRepository.users.push(user)

    await sut.execute(user.id)

    expect(userRepository.users).toHaveLength(0)
  })

  it('should throw if user not found by id', async () => {
    const user = makeUser()
    userRepository.users.push(user)

    await expect(
      sut.execute('invalid-user-id')
    ).rejects.toThrow(new NotFoundError('User'))
  })
})