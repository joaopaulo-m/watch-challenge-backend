import { SubtaskPresenter } from '@/application/presenters/subtask-presenter'
import type { CreateSubtaskUseCase } from '@/application/use-cases/subtask/create/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface CreateSubtaskHttpRequest {
  task_id: string
  title: string
}

export class CreateSubtaskController implements Controller<CreateSubtaskHttpRequest> {
  constructor(
    private readonly useCase: CreateSubtaskUseCase
  ) {}

  async handle(request: CreateSubtaskHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      taskId: request.task_id,
      title: request.title
    })

    return {
      statusCode: 201,
      body: SubtaskPresenter.toDTO(response)
    }
  }
}