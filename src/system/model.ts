import knexConfig from "./configs/knex.ts";

export type ModelIdentifier = number;

export interface ModelField<T> {
  field: keyof T | string;
  description?: string;
  required?: boolean;
}

export interface ModelConfig<T> {
  tableName: string;
  schemaName?: string;
  primaryKey?: keyof T;
  tableAlias?: string;
  fields?: ModelField<T>[];
}

export class Model<T, TNew, TUpdate = TNew> {
  public readonly schemaName?: string;
  public readonly tableName: string;
  public readonly primaryKey?: keyof T;
  public readonly tableAlias?: string;
  public readonly tableFields: ModelField<T>[];

  constructor(config: ModelConfig<T>) {
    this.schemaName = config.schemaName;
    this.tableName = config.tableName;
    this.primaryKey = config.primaryKey;
    this.tableAlias = config.tableAlias;
    this.tableFields = config.fields ?? [];
  }

  protected qb() {
    const builder = knexConfig(this.tableName);
    const scoped = this.schemaName
      ? builder.withSchema(this.schemaName)
      : builder;
    return this.tableAlias ? scoped.as(this.tableAlias) : scoped;
  }

  private getPrimaryKey(): string {
    return (this.primaryKey ?? ("id" as unknown as keyof T)) as string;
  }

  async findAll(): Promise<T[]> {
    try {
      const rows = await this.qb().select("*");
      return rows as T[];
    } catch (error) {
      throw error;
    }
  }

  async findById(id: ModelIdentifier): Promise<T | null> {
    try {
      const row = await this.qb().where(this.getPrimaryKey(), id).first();
      return (row ?? null) as T | null;
    } catch (error) {
      throw error;
    }
  }

  async create(item: TNew): Promise<T> {
    try {
      const inserted = await this.qb()
        .insert(item as Record<string, unknown>)
        .returning("*");
      const created = Array.isArray(inserted) ? inserted[0] : inserted;
      return created as T;
    } catch (error) {
      throw error;
    }
  }

  async update(id: ModelIdentifier, item: TUpdate): Promise<T | null> {
    try {
      const updated = await this.qb()
        .where(this.getPrimaryKey(), id)
        .update(item as Record<string, unknown>)
        .returning("*");
      if (!updated) return null;
      const result = Array.isArray(updated) ? updated[0] : updated;
      return (result as T) ?? null;
    } catch (error) {
      throw error;
    }
  }

  async delete(id: ModelIdentifier): Promise<boolean> {
    try {
      const count = await this.qb().where(this.getPrimaryKey(), id).del();
      return Number(count) > 0;
    } catch (error) {
      throw error;
    }
  }
}
