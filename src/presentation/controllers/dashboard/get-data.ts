import { DashboardPresenter } from '@/application/presenters/dashboard-presenter'
import type { GetDashboardDataUseCase } from '@/application/use-cases/dashboard/get-data/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export class GetDashboardDataController implements Controller {
  constructor(
    private readonly useCase: GetDashboardDataUseCase
  ) {}

  async handle(): Promise<HttpResponse> {
    const response = await this.useCase.execute()

    return {
      statusCode: 200,
      body: DashboardPresenter.toDTO(response)
    }
  }
}