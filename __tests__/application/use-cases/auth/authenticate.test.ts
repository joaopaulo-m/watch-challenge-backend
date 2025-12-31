import { describe, beforeEach, it, expect } from 'vitest'

import { AuthenticateUserUseCase } from '@/application/use-cases/auth/authenticate/use-case'
import { makeUser } from '__tests__/factories/entities/user'
import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { HashServiceMock } from '__tests__/services/hash'
import { JwtServiceMock } from '__tests__/services/jwt'
import { ValidationError } from '@/shared/errors/domain-errors'

describe('AuthenticateUserUseCase', () => {
  let userRepository: InMemoryUserRepository
  let hashService: HashServiceMock
  let jwtService: JwtServiceMock
  let sut: AuthenticateUserUseCase
  
  beforeEach(() => {
    userRepository = new InMemoryUserRepository()
    hashService = new HashServiceMock()
    jwtService = new JwtServiceMock()
    sut = new AuthenticateUserUseCase(userRepository, hashService, jwtService)
  })

  it('should be able to authenticate user', async () => {
    const user = makeUser({ email: 'joe@doe.com', password: 'hashed-secret' })
    userRepository.users.push(user)

    const result = await sut.execute({
      email: 'joe@doe.com',
      password: 'secret'
    })

    expect(result.user.id).toBe(user.id)
    expect(result.accessToken).toBeTruthy()
  })

  it('should throw if user not found by email', async () => {
    const user = makeUser({ email: 'joe@doe.com', password: 'hashed-secret' })
    userRepository.users.push(user)

    await expect(
      sut.execute({
        email: 'invalid@email.com',
        password: 'secret'
      })
    ).rejects.toThrow(new ValidationError('Invalid credentials'))
  })

  it('should throw if user pass wrong password', async () => {
    const user = makeUser({ email: 'joe@doe.com', password: 'hashed-secret' })
    userRepository.users.push(user)

    await expect(
      sut.execute({
        email: 'joe@doe.com',
        password: 'invalid'
      })
    ).rejects.toThrow(new ValidationError('Invalid credentials'))
  })
})