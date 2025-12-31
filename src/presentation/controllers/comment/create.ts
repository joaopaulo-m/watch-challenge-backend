import { CommentPresenter } from '@/application/presenters/comment-presenter'
import type { CreateCommentUseCase } from '@/application/use-cases/comment/create/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface CreateCommentHttpRequest {
  task_id: string
  user_id: string
  content: string
}

export class CreateCommentController implements Controller<CreateCommentHttpRequest> {
  constructor(
    private readonly useCase: CreateCommentUseCase
  ) {}

  async handle(request: CreateCommentHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      taskId: request.task_id,
      userId: request.user_id,
      content: request.content
    })

    return {
      statusCode: 201,
      body: CommentPresenter.toDTO(response)
    }
  }
}