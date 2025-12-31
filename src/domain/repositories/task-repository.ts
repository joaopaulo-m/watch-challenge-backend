import type { Task } from '../entities/task'
import type { BaseRepository } from './base-repository'

export interface ITaskRepository extends BaseRepository<Task> {}