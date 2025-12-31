import { describe, beforeEach, it, expect } from 'vitest'

import { SignUpUseCase } from '@/application/use-cases/auth/sign-up/use-case'
import { InMemoryUserRepository } from '__tests__/repositories/in-memory-user'
import { HashServiceMock } from '__tests__/services/hash'
import { JwtServiceMock } from '__tests__/services/jwt'
import { makeUser } from '__tests__/factories/entities/user'
import { AlreadyExistsError } from '@/shared/errors/domain-errors'

describe('SignUpUseCase', () => {
  let userRepository: InMemoryUserRepository
  let hashService: HashServiceMock
  let jwtService: JwtServiceMock
  let sut: SignUpUseCase
  
  beforeEach(() => {
    userRepository = new InMemoryUserRepository()
    hashService = new HashServiceMock()
    jwtService = new JwtServiceMock()
    sut = new SignUpUseCase(userRepository, hashService, jwtService)
  })

  it('should be able to sign up user', async () => {
    const result = await sut.execute({
      name: 'Joe Doe',
      email: 'joe@doe.com',
      password: 'secret'
    })

    expect(result.user.name).toBe('Joe Doe')
    expect(result.user.email).toBe('joe@doe.com')
    expect(result.user.password).toBe('hashed-secret')
    expect(result.accessToken).toBeTruthy()
  })

  it('should throw if user email is already taken', async () => {
    const user = makeUser({ email: 'joe@doe.com' })
    userRepository.users.push(user)

    await expect(
      sut.execute({
        name: 'Joe Doe',
        email: 'joe@doe.com',
        password: 'secret'
      })
    ).rejects.toThrow(new AlreadyExistsError('User'))
  })
})