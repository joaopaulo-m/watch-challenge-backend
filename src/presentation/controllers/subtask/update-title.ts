import { SubtaskPresenter } from '@/application/presenters/subtask-presenter'
import type { UpdateSubtaskTitleUseCase } from '@/application/use-cases/subtask/update-title/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface UpdateSubtaskTitleHttpRequest {
  subtask_id: string
  title: string
}

export class UpdateSubtaskTitleController implements Controller<UpdateSubtaskTitleHttpRequest> {
  constructor(
    private readonly useCase: UpdateSubtaskTitleUseCase
  ) {}

  async handle(request: UpdateSubtaskTitleHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      subtaskId: request.subtask_id,
      title: request.title
    })

    return {
      statusCode: 200,
      body: SubtaskPresenter.toDTO(response)
    }
  }
}