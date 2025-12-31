import type { User } from '@/domain/entities/user'

export interface AuthenticateUserInputDTO {
  email: string
  password: string
}

export interface AuthenticateUserOutputDTO {
  user: User
  accessToken: string
}