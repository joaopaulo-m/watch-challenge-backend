import type { DeleteCategoryUseCase } from '@/application/use-cases/category/delete/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface DeleteCategoryHttpRequest {
  category_id: string
}

export class DeleteCategoryController implements Controller<DeleteCategoryHttpRequest> {
  constructor(
    private readonly useCase: DeleteCategoryUseCase
  ) {}

  async handle(request: DeleteCategoryHttpRequest): Promise<HttpResponse> {
    await this.useCase.execute(request.category_id)

    return {
      statusCode: 204,
      body: undefined
    }
  }
}