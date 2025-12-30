import { Controller } from "../system/controller.ts";
import type { IRole, IRoleNew, IRoleUpdate } from "./role.interface.ts";
import { RoleModel } from "./role.model.ts";

export class RoleController extends Controller<IRole, IRoleNew, IRoleUpdate> {
  constructor() {
    super(new RoleModel());
  }
}
