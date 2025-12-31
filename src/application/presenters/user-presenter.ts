import type { User } from '@/domain/entities/user'

export interface UserOutputDTO {
  id: string
  name: string
  email: string
}

export class UserPresenter {
  static toDTO(user: User): UserOutputDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email
    }
  }
}