import type { DeleteTaskUseCase } from '@/application/use-cases/task/delete/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface DeleteTaskRequest {
  task_id: string
}

export class DeleteTaskController implements Controller<DeleteTaskRequest> {
  constructor(
    private readonly useCase: DeleteTaskUseCase
  ) {}

  async handle(request: DeleteTaskRequest): Promise<HttpResponse> {
    await this.useCase.execute(request.task_id)

    return {
      statusCode: 204,
      body: undefined
    }
  }
}