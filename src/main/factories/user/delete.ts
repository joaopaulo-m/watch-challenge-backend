import { DeleteUserUseCase } from '@/application/use-cases/user/delete/use-case'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { DeleteUserController } from '@/presentation/controllers/user/delete'

export const makeDeleteUserController = () => {
  const userRepo = new PrismaUserRepository()
  const useCase = new DeleteUserUseCase(userRepo)
  return new DeleteUserController(useCase)
}