import knexConfig from "../system/database/db.ts";
import { Model } from "../system/model.ts";
import type { IUser, IUserNew, IUserUpdate } from "./user.interface.ts";

export class UserModel extends Model<IUser, IUserNew, IUserUpdate> {
  protected pool() {
    const builder = knexConfig(this.tableName);
    const scoped = this.schemaName
      ? builder.withSchema(this.schemaName)
      : builder;
    return this.tableAlias ? scoped.as(this.tableAlias) : scoped;
  }

  constructor() {
    super({
      schemaName: "admin",
      tableName: "users",
      primaryKey: "user_id",
      fields: [
        {
          field: "user_id",
          description: "User's unique identifier",
          required: false,
        },
        {
          field: "user_nm",
          description: "User's full name",
          required: true,
        },
        {
          field: "email",
          description: "",
          required: true,
        },
        {
          field: "password",
          description: "",
          required: true,
        },
        {
          field: "is_active",
          description: "",
          required: true,
        },
        {
          field: "role_id",
          description: "Role ID",
          required: true,
        },
      ],
    });
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const result = await this.pool().select("*").where("email", email).first();
    return (result ?? null) as IUser | null;
  }

  async userProfile(user_id: number) {
    try {
      const result = await this.pool()
        .select([
          "u.user_nm",
          "p.first_name",
          "p.last_name",
          "u.email",
          "p.phone",
          "p.avatar_url",
        ])
        .from("profiles as p")
        .leftJoin("users as u", "p.user_id", "u.user_id")
        .where("p.user_id", user_id)
        .first();

      return result;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  updateUserProfile = async (user_id: number, profileData: Partial<IUser>) => {
    try {
      const result = await this.pool()
        .update(profileData)
        .where("user_id", user_id);

      return result;
    } catch (error: any) {
      throw new Error(error.message);
    }
  };
}
