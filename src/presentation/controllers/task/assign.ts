import type { AssignTaskUseCase } from '@/application/use-cases/task/assign/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface AssignTaskHttpRequest {
  task_id: string
  user_id: string
}

export class AssignTaskController implements Controller<AssignTaskHttpRequest> {
  constructor(
    private readonly useCase: AssignTaskUseCase
  ) {}

  async handle(request: AssignTaskHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute({
      userId: request.user_id,
      taskId: request.task_id
    })

    return {
      statusCode: 204,
      body: undefined
    }
  }
}