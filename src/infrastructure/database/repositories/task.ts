import { randomUUID } from 'crypto'

import type { Task } from '@/domain/entities/task'
import type { ITaskRepository } from '@/domain/repositories/task-repository'
import { prisma } from '../client'
import { TaskMapper } from '../mappers/task-mapper'

export class PrismaTaskRepository implements ITaskRepository {
  async findById(id: string): Promise<Task | null> {
    const task = await prisma.task.findUnique({
      where: {
        id
      },
      include: {
        category: true,
        comments: true,
        subtasks: true,
        users_tasks: {
          include: {
            user: true
          }
        }
      }
    })

    if (task) return TaskMapper.toDomain(task)
    return null
  }

  async findAll(): Promise<Task[]> {
    const tasks = await prisma.task.findMany({
      include: {
        category: true,
        comments: true,
        subtasks: true,
        users_tasks: {
          include: {
            user: true
          }
        }
      }
    })

    return tasks.map(TaskMapper.toDomain)
  }

  async create(entity: Task): Promise<void> {
    const { users_tasks,  categoryId, ...data } = TaskMapper.toPersistenceForCreate(entity)

    await prisma.task.create({
      data: {
        ...data,
        category_id: categoryId,
        users_tasks: {
          createMany: {
            data: users_tasks.map(({user}) => ({
              id: randomUUID(),
              user_id: user.id
            }))
          }
        }
      }
    })
  }

  async update(entity: Task): Promise<void> {
    const { id, categoryId, users_tasks, ...data } = TaskMapper.toPersistenceForUpdate(entity)

    await prisma.task.update({
      where: {
        id
      },
      data: {
        ...data,
        category_id: categoryId,
        users_tasks: {
          deleteMany: {},
          createMany: {
            data: users_tasks.map(({user}) => ({
              id: randomUUID(),
              user_id: user.id
            }))
          }
        }
      }
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.task.delete({
      where: {
        id
      }
    })
  }
}