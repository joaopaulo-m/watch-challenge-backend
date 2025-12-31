import type { UnassignTaskUseCase } from '@/application/use-cases/task/unassign/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface UnassignTaskHttpRequest {
  task_id: string
  user_id: string
}

export class UnassignTaskController implements Controller<UnassignTaskHttpRequest> {
  constructor(
    private readonly useCase: UnassignTaskUseCase
  ) {}

  async handle(request: UnassignTaskHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute({
      taskId: request.task_id,
      userId: request.user_id
    })

    return {
      statusCode: 204,
      body: undefined
    }
  }
}