import { TaskPresenter } from '@/application/presenters/task-presenter'
import type { CreateTaskUseCase } from '@/application/use-cases/task/create/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface CreateTaskHttpRequest {
  category_id: string
  name: string
  description: string
  due_date: Date
}

export class CreateTaskController implements Controller<CreateTaskHttpRequest> {
  constructor(
    private readonly useCase: CreateTaskUseCase
  ) {}

  async handle(request: CreateTaskHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      categoryId: request.category_id,
      name: request.name,
      description: request.description,
      dueDate: request.due_date
    })

    return {
      statusCode: 201,
      body: TaskPresenter.toDTO(response)
    }
  }
}