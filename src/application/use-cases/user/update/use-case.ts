import type { IUserRepository } from '@/domain/repositories/user-repository'
import type { UpdateUserInputDTO, UpdateUserOutputDTO } from './dto'
import { AlreadyExistsError, NotFoundError } from '@/shared/errors/domain-errors'

export class UpdateUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository
  ) {}

  async execute(props: UpdateUserInputDTO): Promise<UpdateUserOutputDTO> {
    const user = await this.userRepo.findById(props.userId)

    if (!user) {
      throw new NotFoundError('User')
    }

    if (props.name) {
      user.updateName(props.name)
    }

    if (props.email) {
      const emailAlreadyTaken = await this.userRepo.findByEmail(props.email)

      if (emailAlreadyTaken) {
        throw new AlreadyExistsError('User')
      }

      user.updateEmail(props.email)
    }

    await this.userRepo.update(user)
    return user
  }
}