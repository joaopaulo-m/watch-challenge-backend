import type { GetDashboardDataOutputDTO } from '../use-cases/dashboard/get-data/dto'

export interface CategoryProgressOutputDTO {
  category_id: string;
  category_name: string;
  completion_rate: number;
}

export interface TopContributorOutputDTO {
  user_id: string;
  name: string;
  completed_tasks: number;
}

export interface DashboardOutputDTO {
  total_tasks: number
  completed_tasks: number
  in_progress_tasks: number
  completion_rate: number
  category_progress: CategoryProgressOutputDTO[]
  top_contributors: TopContributorOutputDTO[]
}

export class DashboardPresenter {
  static toDTO(domain: GetDashboardDataOutputDTO): DashboardOutputDTO {
    return {
      total_tasks: domain.totalTasks,
      completed_tasks: domain.completedTasks,
      in_progress_tasks: domain.inProgressTasks,
      completion_rate: domain.completionRate,
      category_progress: domain.categoryProgress.map(cp => ({
        category_id: cp.categoryId,
        category_name: cp.categoryName,
        completion_rate: cp.completionRate
      })),
      top_contributors: domain.topContributors.map(tc => ({
        user_id: tc.userId,
        name: tc.name,
        completed_tasks: tc.completedTasks
      }))
    }
  }
}