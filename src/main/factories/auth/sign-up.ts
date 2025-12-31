import { SignUpUseCase } from '@/application/use-cases/auth/sign-up/use-case'
import { PrismaUserRepository } from '@/infrastructure/database/repositories/user'
import { BcryptHashService } from '@/infrastructure/services/bcrypt-hash'
import { JwtAdapter } from '@/infrastructure/services/jsonwebtoken'
import { SignUpController } from '@/presentation/controllers/auth/sign-up'

export const makeSignUpController = () => {
  const userRepo = new PrismaUserRepository()
  const hashService = new BcryptHashService()
  const jwtService = new JwtAdapter(process.env.JWT_SECRET || '')
  const useCase = new SignUpUseCase(
    userRepo,
    hashService,
    jwtService
  )
  return new SignUpController(useCase)
}