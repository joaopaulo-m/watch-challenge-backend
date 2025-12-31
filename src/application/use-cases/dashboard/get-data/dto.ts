export interface CategoryProgressDTO {
  categoryId: string;
  categoryName: string;
  completionRate: number;
}

export interface TopContributorDTO {
  userId: string;
  name: string;
  completedTasks: number;
}

export interface GetDashboardDataOutputDTO {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  completionRate: number;
  categoryProgress: CategoryProgressDTO[];
  topContributors: TopContributorDTO[];
}

export interface DashboardReadRepository {
  getTotalTasks(): Promise<number>;
  getCompletedTasks(): Promise<number>;
  getInProgressTasks(): Promise<number>;
  getCategoryProgress(): Promise<CategoryProgressDTO[]>;
  getTopContributors(): Promise<TopContributorDTO[]>;
}