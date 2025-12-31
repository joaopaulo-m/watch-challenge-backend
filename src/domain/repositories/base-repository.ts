export interface BaseRepository<Entity> {
  findById(id: string): Promise<Entity | null>;
  findAll(): Promise<Entity[]>;

  create(entity: Entity): Promise<void>;

  update(entity: Entity): Promise<void>;

  delete(id: string): Promise<void>;
}
