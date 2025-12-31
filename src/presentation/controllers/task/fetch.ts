import { TaskPresenter } from '@/application/presenters/task-presenter'
import type { FetchTasksUseCase } from '@/application/use-cases/task/fetch/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export class FetchTaskController implements Controller {
  constructor(
    private readonly useCase: FetchTasksUseCase
  ) {}

  async handle(): Promise<HttpResponse> {
    const response = await this.useCase.execute()

    return {
      statusCode: 200,
      body: response.map(TaskPresenter.toDTO)
    }
  }
}