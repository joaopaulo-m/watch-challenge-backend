import {
  DashboardReadRepository,
  GetDashboardDataOutputDTO,
} from './dto'

export class GetDashboardDataUseCase {
  constructor(
    private readonly dashboardRepo: DashboardReadRepository
  ) {}

  async execute(): Promise<GetDashboardDataOutputDTO> {
    const [
      totalTasks,
      completedTasks,
      inProgressTasks,
      categoryProgress,
      topContributors,
    ] = await Promise.all([
      this.dashboardRepo.getTotalTasks(),
      this.dashboardRepo.getCompletedTasks(),
      this.dashboardRepo.getInProgressTasks(),
      this.dashboardRepo.getCategoryProgress(),
      this.dashboardRepo.getTopContributors(),
    ])

    const completionRate = totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100)

    return {
      totalTasks,
      completedTasks,
      inProgressTasks,
      completionRate,
      categoryProgress,
      topContributors,
    }
  }
}
