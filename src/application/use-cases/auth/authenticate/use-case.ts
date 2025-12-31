import type { IHashService } from '@/application/services/hash-service'
import type { IJwtService } from '@/application/services/jwt-service'
import type { IUserRepository } from '@/domain/repositories/user-repository'
import type { AuthenticateUserInputDTO, AuthenticateUserOutputDTO } from './dto'
import { ValidationError } from '@/shared/errors/domain-errors'

export class AuthenticateUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly hashService: IHashService,
    private readonly jwtService: IJwtService
  ) {}

  async execute(props: AuthenticateUserInputDTO): Promise<AuthenticateUserOutputDTO> {
    const user = await this.userRepo.findByEmail(props.email)

    if (!user) {
      throw new ValidationError('Invalid credentials')
    }

    const isPasswordValid = await this.hashService.compare(props.password, user.password)

    if (!isPasswordValid) {
      throw new ValidationError('Invalid credentials')
    }

    const accessToken = await this.jwtService.sign(user.id)

    return {
      user,
      accessToken
    }
  }
}