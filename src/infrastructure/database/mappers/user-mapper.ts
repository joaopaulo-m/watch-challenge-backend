import { User } from '@/domain/entities/user'

export type PersistenceUser = {
  id: string
  name: string
  email: string
  password: string
}

export class UserMapper {
  static toDomain(raw: PersistenceUser): User {
    return new User({
      name: raw.name,
      email: raw.email,
      password: raw.password
    }, raw.id)
  }

  static toPersistence(domain: User): PersistenceUser {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email,
      password: domain.password
    }
  }
}