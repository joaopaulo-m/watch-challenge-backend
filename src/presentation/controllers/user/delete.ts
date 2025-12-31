import type { DeleteUserUseCase } from '@/application/use-cases/user/delete/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface DeleteUserHttpRequest {
  user_id: string
}

export class DeleteUserController implements Controller<DeleteUserHttpRequest> {
  constructor(
    private readonly useCase: DeleteUserUseCase
  ) {}

  async handle(request: DeleteUserHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute(request.user_id)

    return {
      statusCode: 204,
      body: undefined
    }
  }
}