import { UserPresenter } from '@/application/presenters/user-presenter'
import type { UpdateUserUseCase } from '@/application/use-cases/user/update/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface UpdateUserHttpRequest {
  user_id: string
  name?: string
  email?: string
}

export class UpdateUserController implements Controller<UpdateUserHttpRequest> {
  constructor(
    private readonly useCase: UpdateUserUseCase
  ) {}

  async handle(request: UpdateUserHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      userId: request.user_id,
      ...request
    })

    return {
      statusCode: 200,
      body: UserPresenter.toDTO(response)
    }
  }
}