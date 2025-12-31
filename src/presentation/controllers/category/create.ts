import { CategoryPresenter } from '@/application/presenters/category-presenter'
import type { CreateCategoryUseCase } from '@/application/use-cases/category/create/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface CreateCategoryHttpRequest {
  name: string
  color: string
}

export class CreateCategoryController implements Controller<CreateCategoryHttpRequest> {
  constructor(
    private readonly useCase: CreateCategoryUseCase
  ) {}

  async handle(request: CreateCategoryHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute(request)

    return {
      statusCode: 201,
      body: CategoryPresenter.toDTO(response)
    }
  }
}