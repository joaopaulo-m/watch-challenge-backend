import { TaskPresenter } from '@/application/presenters/task-presenter'
import type { GetTaskByIdUseCase } from '@/application/use-cases/task/get-by-id/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface GetTaskByIdHttpRequest {
  task_id: string
}

export class GetTaskByIdController implements Controller<GetTaskByIdHttpRequest> {
  constructor(
    private readonly useCase: GetTaskByIdUseCase
  ) {}

  async handle(request: GetTaskByIdHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute(request.task_id)

    return {
      statusCode: 200,
      body: TaskPresenter.toDTO(response)
    }
  }
}