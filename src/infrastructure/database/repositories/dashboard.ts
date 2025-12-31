import type { CategoryProgressDTO, DashboardReadRepository, TopContributorDTO } from '@/application/use-cases/dashboard/get-data/dto'
import { prisma } from '../client'

export class PrismaDashboardReadRepository implements DashboardReadRepository {
  async getTotalTasks() {
    return prisma.task.count()
  }

  async getCompletedTasks() {
    return prisma.task.count({
      where: {
        subtasks: {
          every: { is_completed: true },
          some: {},
        },
      },
    })
  }

  async getInProgressTasks() {
    return prisma.task.count({
      where: {
        AND: [
          { subtasks: { some: { is_completed: true } } },
          { subtasks: { some: { is_completed: false } } },
        ],
      },
    })
  }

  async getCategoryProgress(): Promise<CategoryProgressDTO[]> {
    const categories = await prisma.category.findMany({
      include: {
        tasks: {
          include: {
            subtasks: true,
          },
        },
      },
    })

    return categories.map((cat) => {
      const totalSub = cat.tasks.flatMap(t => t.subtasks).length

      const completedSub = cat.tasks
        .flatMap(t => t.subtasks)
        .filter(s => s.is_completed).length

      const completionRate =
        totalSub === 0 ? 0 : Math.round((completedSub / totalSub) * 100)

      return {
        categoryId: cat.id,
        categoryName: cat.name,
        completionRate,
      }
    })
  }

  async getTopContributors(): Promise<TopContributorDTO[]> {
    const users = await prisma.user.findMany({
      include: {
        users_tasks: {
          include: {
            task: {
              include: {
                subtasks: true,
              },
            },
          },
        },
      },
    })

    return users
      .map((u) => {
        const completedTasks = u.users_tasks.filter((ut) =>
          ut.task.subtasks.length > 0 &&
          ut.task.subtasks.every((s) => s.is_completed)
        ).length

        return {
          userId: u.id,
          name: u.name,
          completedTasks,
        }
      })
      .sort((a, b) => b.completedTasks - a.completedTasks)
      .slice(0, 5)
  }
}
