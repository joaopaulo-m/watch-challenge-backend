import type { User } from '@/domain/entities/user'

export interface UpdateUserInputDTO {
  userId: string
  name?: string
  email?: string
}

export type UpdateUserOutputDTO = User