import type { IUserRepository } from '@/domain/repositories/user-repository'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class DeleteUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository
  ) {}

  async execute(id: string): Promise<void> {
    const user = await this.userRepo.findById(id)

    if (!user) {
      throw new NotFoundError('User')
    }

    await this.userRepo.delete(id)
    return void 0
  }
}