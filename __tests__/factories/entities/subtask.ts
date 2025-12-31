import { Subtask } from '@/domain/entities/subtask'
import { EXAMPLE_UUID } from '@/shared/utils/is-uuid'

export const makeSubtask = (props?: Partial<Subtask>) => new Subtask({
  taskId: EXAMPLE_UUID,
  title: 'Create application campaigns',
  isCompleted: false,
  ...props
})