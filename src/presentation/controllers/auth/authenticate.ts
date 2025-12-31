import { UserPresenter } from '@/application/presenters/user-presenter'
import type { AuthenticateUserUseCase } from '@/application/use-cases/auth/authenticate/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface AuthenticateUserHttpRequest {
  email: string
  password: string
}

export class AuthenticateUserController implements Controller<AuthenticateUserHttpRequest> {
  constructor(
    private readonly useCase: AuthenticateUserUseCase
  ) {}

  async handle(request: AuthenticateUserHttpRequest): Promise<HttpResponse> {
    const { accessToken, user } = await this.useCase.execute(request)

    return {
      statusCode: 200,
      body: {
        user: UserPresenter.toDTO(user),
        access_token: accessToken,
      }
    }
  }
}