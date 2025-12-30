import { Model } from "../system/model.ts";
import type { IRole, IRoleNew, IRoleUpdate } from "./role.interface.ts";

export class RoleModel extends Model<IRole, IRoleNew, IRoleUpdate> {
  constructor() {
    super({
      schemaName: "admin",
      tableName: "roles",
      primaryKey: "role_id",
      fields: [
        {
          field: "role_id",
          description: "Role's unique identifier",
          required: false,
        },
        {
          field: "role_nm",
          description: "Role's name",
          required: true,
        },
      ],
    });
  }
}
