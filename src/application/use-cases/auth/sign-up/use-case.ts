import type { IUserRepository } from '@/domain/repositories/user-repository'
import type { SignUpInputDTO, SignUpOutputDTO } from './dto'
import type { IHashService } from '@/application/services/hash-service'
import type { IJwtService } from '@/application/services/jwt-service'
import { User } from '@/domain/entities/user'
import { AlreadyExistsError } from '@/shared/errors/domain-errors'

export class SignUpUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly hashService: IHashService,
    private readonly jwtService: IJwtService
  ) {}

  async execute(props: SignUpInputDTO): Promise<SignUpOutputDTO> {
    const userAlreadyExists = await this.userRepo.findByEmail(props.email)

    if (userAlreadyExists) {
      throw new AlreadyExistsError('User')
    }

    const passwordHash = await this.hashService.hash(props.password)

    const user = new User({
      name: props.name,
      email: props.email,
      password: passwordHash
    })

    await this.userRepo.create(user)

    const accessToken = await this.jwtService.sign(user.id)

    return {
      user,
      accessToken
    }
  }
}