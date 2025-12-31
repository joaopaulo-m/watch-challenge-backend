import type { IUserRepository } from '@/domain/repositories/user-repository'
import type { GetUserByIdOutputDTO } from './dto'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class GetUserByIdUseCase {
  constructor(
    private readonly userRepo: IUserRepository
  ) {}

  async execute(id: string): Promise<GetUserByIdOutputDTO> {
    const user = await this.userRepo.findById(id)

    if (!user) {
      throw new NotFoundError('User')
    }

    return user
  }
}