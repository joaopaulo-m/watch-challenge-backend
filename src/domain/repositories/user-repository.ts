import type { User } from '../entities/user'
import type { BaseRepository } from './base-repository'

export interface IUserRepository extends BaseRepository<User> {
  findByEmail: (email: string) => Promise<User | null>
}