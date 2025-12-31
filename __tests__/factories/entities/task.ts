import { Task } from '@/domain/entities/task'
import { makeCategory } from './category'

export const makeTask = (props?: Partial<Task>) => new Task({
  name: 'Add feature',
  description: 'Add new feature to application',
  dueDate: new Date(2030, 1, 1),
  category: makeCategory(),
  users: [],
  ...props
})