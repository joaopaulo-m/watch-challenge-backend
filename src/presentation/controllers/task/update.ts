import { TaskPresenter } from '@/application/presenters/task-presenter'
import type { UpdateTaskUseCase } from '@/application/use-cases/task/update/use-case'
import type { Controller } from '@/presentation/protocols/controller'
import type { HttpResponse } from '@/presentation/protocols/http'

export interface UpdateTaskHttpRequest {
  task_id: string
  category_id?: string
  name?: string
  description?: string
  due_date?: Date
}

export class UpdateTaskController implements Controller<UpdateTaskHttpRequest> {
  constructor(
    private readonly useCase: UpdateTaskUseCase
  ) {}

  async handle(request: UpdateTaskHttpRequest): Promise<HttpResponse> {
    const response = await this.useCase.execute({
      taskId: request.task_id,
      categoryId: request.category_id,
      name: request.name,
      description: request.description,
      dueDate: request.due_date
    })

    return {
      statusCode: 200,
      body: TaskPresenter.toDTO(response)
    }
  }
}