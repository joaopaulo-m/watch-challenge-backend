import type { User } from '@/domain/entities/user'
import type { IUserRepository } from '@/domain/repositories/user-repository'
import { prisma } from '../client'
import { UserMapper } from '../mappers/user-mapper'

export class PrismaUserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        id
      }
    })

    if (user) return UserMapper.toDomain(user)
    return null
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        email
      }
    })

    if (user) return UserMapper.toDomain(user)
    return null
  }

  async findAll(): Promise<User[]> {
    const users = await prisma.user.findMany()

    return users.map(UserMapper.toDomain)
  }

  async create(entity: User): Promise<void> {
    await prisma.user.create({
      data: {
        ...UserMapper.toPersistence(entity)
      }
    })
  }

  async update(entity: User): Promise<void> {
    const { id, ...data } = UserMapper.toPersistence(entity)

    await prisma.user.update({
      where: {
        id
      },
      data
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.user.delete({
      where: { id }
    })
  }
}