import { Model } from "./model.ts";
import {
  HttpStatusCode,
  HTTP_STATUS_INFO,
} from "./interface/htttp-status-code.interface.ts";
import type {
  HttpStatusCodeValue,
  HttpStatusInfo,
} from "./interface/htttp-status-code.interface.ts";
import type { Response } from "./interface/response.interface.ts";
import type { Request } from "express";

export type Identifier<T, TNew, TUpdate> = Parameters<
  Model<T, TNew, TUpdate>["findById"]
>[0];

export class Controller<
  T,
  TNew,
  TUpdate = TNew,
  TModel extends Model<T, TNew, TUpdate> = Model<T, TNew, TUpdate>
> {
  protected readonly model: TModel;

  constructor(model: TModel) {
    this.model = model;
  }

  private getStatusInfo(status: HttpStatusCodeValue): HttpStatusInfo {
    return (
      HTTP_STATUS_INFO[status] ?? {
        code: status,
        description: "No description available for this status code.",
      }
    );
  }

  protected success<TData>(
    data: TData,
    status: HttpStatusCodeValue = HttpStatusCode.OK
  ): Response<TData> {
    return {
      ok: true,
      data,
      status,
      message: this.getStatusInfo(status),
    };
  }

  protected failure<TData>(
    error: unknown,
    fallback = "Unexpected error",
    status: HttpStatusCodeValue = HttpStatusCode.INTERNAL_SERVER_ERROR
  ): Response<TData> {
    const message = error instanceof Error ? error.message : fallback;
    return {
      ok: false,
      error: message,
      status,
      message: this.getStatusInfo(status),
    };
  }

  protected notFound<TData>(message = "Resource not found"): Response<TData> {
    return {
      ok: false,
      error: message,
      status: HttpStatusCode.NOT_FOUND,
      message: this.getStatusInfo(HttpStatusCode.NOT_FOUND),
    };
  }

  protected getIdFromReq(req: Request): Identifier<T, TNew, TUpdate> {
    return req.params.id as unknown as Identifier<T, TNew, TUpdate>;
  }

  async getAll(_req: Request): Promise<Response<T[]>> {
    try {
      const data = await this.model.findAll();
      return this.success(data, HttpStatusCode.OK);
    } catch (error) {
      return this.failure<T[]>(error);
    }
  }

  async getById(req: Request): Promise<Response<T | null>> {
    try {
      const id = this.getIdFromReq(req);
      const record = await this.model.findById(id);
      if (!record) {
        return this.notFound();
      }
      return this.success(record);
    } catch (error) {
      return this.failure<T | null>(error);
    }
  }

  async create(req: Request): Promise<Response<T>> {
    try {
      const payload = req.body as TNew;
      const created = await this.model.create(payload);
      return this.success(created, HttpStatusCode.CREATED);
    } catch (error) {
      return this.failure<T>(error);
    }
  }

  async update(req: Request): Promise<Response<T | null>> {
    try {
      const id = this.getIdFromReq(req);
      const payload = req.body as TUpdate;
      const updated = await this.model.update(id, payload);
      if (!updated) {
        return this.notFound();
      }
      return this.success(updated, HttpStatusCode.OK);
    } catch (error) {
      return this.failure<T | null>(error);
    }
  }

  async delete(req: Request): Promise<Response<boolean>> {
    try {
      const id = this.getIdFromReq(req);
      const removed = await this.model.delete(id);
      if (!removed) {
        return this.notFound();
      }
      return this.success(true, HttpStatusCode.OK);
    } catch (error) {
      return this.failure<boolean>(error);
    }
  }
}
