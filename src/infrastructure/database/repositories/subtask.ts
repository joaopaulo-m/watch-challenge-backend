import type { Subtask } from '@/domain/entities/subtask'
import type { ISubtaskRepository } from '@/domain/repositories/subtask-repository'
import { prisma } from '../client'
import { SubtaskMapper } from '../mappers/subtask-mapper'

export class PrismaSubtaskRepository implements ISubtaskRepository {
  async findById(id: string): Promise<Subtask | null> {
    const subtask = await prisma.subtask.findUnique({
      where: {
        id
      }
    })

    if (subtask) return SubtaskMapper.toDomain(subtask)
    return null
  } 

  async findAll(): Promise<Subtask[]> {
    const subtasks = await prisma.subtask.findMany()

    return subtasks.map(SubtaskMapper.toDomain)
  }

  async create(entity: Subtask): Promise<void> {
    await prisma.subtask.create({
      data: {
        ...SubtaskMapper.toPersistence(entity)
      }
    })
  }

  async update(entity: Subtask): Promise<void> {
    const { id, ...data } = SubtaskMapper.toPersistence(entity)

    await prisma.subtask.update({
      where: {
        id
      },
      data
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.subtask.delete({
      where: {
        id
      }
    })
  }
}