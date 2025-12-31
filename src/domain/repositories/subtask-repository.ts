import type { Subtask } from '../entities/subtask'
import type { BaseRepository } from './base-repository'

export interface ISubtaskRepository extends BaseRepository<Subtask> {}