import { CategoryPresenter } from '@/application/presenters/category-presenter'
import type { FetchCategoriesUseCase } from '@/application/use-cases/category/fetch/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface FetchCategoriesHttpRequest {
  name?: string
}

export class FetchCategoriesController implements Controller<FetchCategoriesHttpRequest> {
  constructor(
    private readonly useCase: FetchCategoriesUseCase
  ) {}

  async handle(request: FetchCategoriesHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute(request)

    return {
      statusCode: 200,
      body: response.map(CategoryPresenter.toDTO)
    }
  }
}