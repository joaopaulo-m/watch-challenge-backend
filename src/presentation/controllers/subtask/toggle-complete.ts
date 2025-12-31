import type { ToggleSubtaskCompleteUseCase } from '@/application/use-cases/subtask/toggle-complete/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface ToggleSubtaskCompleteHttpRequest {
  subtask_id: string
}

export class ToggleSubtaskCompleteController implements Controller<ToggleSubtaskCompleteHttpRequest> {
  constructor(
    private readonly useCase: ToggleSubtaskCompleteUseCase
  ) {}

  async handle(request: ToggleSubtaskCompleteHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute(request.subtask_id)

    return {
      statusCode: 204,
      body: undefined
    }
  }
}