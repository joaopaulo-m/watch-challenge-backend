import { UserPresenter } from '@/application/presenters/user-presenter'
import type { GetUserByIdUseCase } from '@/application/use-cases/user/get-by-id/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface GetUserByIdHttpRequest {
  user_id: string
}

export class GetUserByIdController implements Controller<GetUserByIdHttpRequest> {
  constructor(
    private readonly useCase: GetUserByIdUseCase
  ) {}

  async handle(request: GetUserByIdHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute(request.user_id)

    return {
      statusCode: 200,
      body: UserPresenter.toDTO(response)
    }
  }
}