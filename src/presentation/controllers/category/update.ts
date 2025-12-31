import { CategoryPresenter } from '@/application/presenters/category-presenter'
import type { UpdateCategoryUseCase } from '@/application/use-cases/category/update/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface UpdateCategoryHttpRequest {
  category_id: string
  name?: string
  color?: string
}

export class UpdateCategoryController implements Controller<UpdateCategoryHttpRequest> {
  constructor(
    private readonly useCase: UpdateCategoryUseCase
  ) {}

  async handle(request: UpdateCategoryHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      categoryId: request.category_id,
      ...request
    })

    return {
      statusCode: 200,
      body: CategoryPresenter.toDTO(response)
    }
  }
}