import { UpdateUserUseCase } from '@/application/use-cases/user/update/use-case'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { UpdateUserController } from '@/presentation/controllers/user/update'

export const makeUpdateUserController = () => {
  const userRepo = new PrismaUserRepository()
  const useCase = new UpdateUserUseCase(userRepo)
  return new UpdateUserController(useCase)
}