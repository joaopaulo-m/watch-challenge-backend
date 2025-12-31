import { UserPresenter } from '@/application/presenters/user-presenter'
import type { SignUpUseCase } from '@/application/use-cases/auth/sign-up/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface SignUpHttpRequest {
  name: string
  email: string
  password: string
}

export class SignUpController implements Controller<SignUpHttpRequest> {
  constructor(
    private readonly useCase: SignUpUseCase
  ) {}

  async handle(request: SignUpHttpRequest): Promise<HttpResponse> {
    const { user, accessToken } = await this.useCase.execute(request)

    return {
      statusCode: 201,
      body: {
        user: UserPresenter.toDTO(user),
        access_token: accessToken
      }
    }
  }
}