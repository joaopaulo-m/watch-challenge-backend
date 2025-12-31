import type { DeleteCommentUseCase } from '@/application/use-cases/comment/delete/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface DeleteCommentHttpRequest {
  user_id: string
  comment_id: string
}

export class DeleteCommentController implements Controller<DeleteCommentHttpRequest> {
  constructor(
    private readonly useCase: DeleteCommentUseCase
  ) {}

  async handle(request: DeleteCommentHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute({
      userId: request.user_id,
      commentId: request.comment_id
    })

    return {
      statusCode: 204,
      body: undefined
    }
  }
}