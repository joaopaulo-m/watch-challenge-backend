import type { User } from '@/domain/entities/user'
import type { IUserRepository } from '@/domain/repositories/user-repository'

export class InMemoryUserRepository implements IUserRepository {
  public users: User[] = []

  async findById(id: string): Promise<User | null> {
    const user = this.users.find(u => u.id === id)

    if (user) return user
    return null
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = this.users.find(u => u.email === email)

    if (user) return user
    return null
  }

  async findAll(): Promise<User[]> {
    return this.users
  }

  async create(entity: User): Promise<void> {
    this.users.push(entity)
  }

  async update(entity: User): Promise<void> {
    const index = this.users.findIndex(u => u.id === entity.id)

    if (index !== -1) {
      this.users[index] = entity
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.users.findIndex(u => u.id === id)

    if (index !== -1) {
      this.users.splice(index, 1)
    }
  }
}