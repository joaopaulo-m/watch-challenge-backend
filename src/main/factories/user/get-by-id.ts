import { GetUserByIdUseCase } from '@/application/use-cases/user/get-by-id/use-case'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { GetUserByIdController } from '@/presentation/controllers/user/get-by-id'

export const makeGetUserByIdController = () => {
  const userRepo = new PrismaUserRepository()
  const useCase = new GetUserByIdUseCase(userRepo)
  return new GetUserByIdController(useCase)
}