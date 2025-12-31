import type { DeleteSubtaskUseCase } from '@/application/use-cases/subtask/delete/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface DeleteSubtaskHttpRequest {
  subtask_id: string
}

export class DeleteSubtaskController implements Controller<DeleteSubtaskHttpRequest> {
  constructor(
    private readonly useCase: DeleteSubtaskUseCase
  ) {}

  async handle(request: DeleteSubtaskHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute(request.subtask_id)

    return {
      statusCode: 204,
      body: undefined
    }
  }
}