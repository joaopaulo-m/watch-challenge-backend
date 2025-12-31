import type { User } from '@/domain/entities/user'

export interface SignUpInputDTO {
  name: string
  email: string
  password: string
}

export interface SignUpOutputDTO {
  user: User
  accessToken: string
}