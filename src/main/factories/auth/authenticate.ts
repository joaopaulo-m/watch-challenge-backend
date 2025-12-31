import { AuthenticateUserUseCase } from '@/application/use-cases/auth/authenticate/use-case'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { BcryptHashService } from '@/infrastructure/services/bcrypt-hash'
import { JwtAdapter } from '@/infrastructure/services/jsonwebtoken'
import { AuthenticateUserController } from '@/presentation/controllers/auth/authenticate'

export const makeAuthenticateUserController = () => {
  const userRepo = new PrismaUserRepository()
  const hashService = new BcryptHashService()
  const jwtService = new JwtAdapter(process.env.JWT_SECRET || '')
  const useCase = new AuthenticateUserUseCase(
    userRepo,
    hashService,
    jwtService
  )
  return new AuthenticateUserController(useCase)
}