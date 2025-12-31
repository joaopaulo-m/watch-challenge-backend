import { GetDashboardDataUseCase } from '@/application/use-cases/dashboard/get-data/use-case'
import { PrismaDashboardReadRepository } from '@/infrastructure/database/repositories/dashboard'
import { GetDashboardDataController } from '@/presentation/controllers/dashboard/get-data'

export const makeGetDashboardDataController = () => {
  const dashboardRepo = new PrismaDashboardReadRepository()
  const useCase = new GetDashboardDataUseCase(dashboardRepo)
  return new GetDashboardDataController(useCase)
}