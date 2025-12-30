import { Model } from "../system/model.ts";
import type {
  IProfile,
  IProfileNew,
  IProfileUpdate,
} from "./profile.interface.ts";

export class ProfileModel extends Model<IProfile, IProfileNew, IProfileUpdate> {
  constructor() {
    super({
      schemaName: "admin",
      tableName: "profiles",
      primaryKey: "profile_id",
      fields: [
        {
          field: "profile_id",
          description: "Profile unique identifier",
          required: false,
        },
        {
          field: "first_name",
          description: "First name of the profile",
          required: true,
        },
        {
          field: "last_name",
          description: "Last name of the profile",
          required: true,
        },
        {
          field: "phone",
          description: "Phone number of the profile",
          required: true,
        },
        {
          field: "avatar_url",
          description: "Avatar Url ",
          required: false,
        },
        {
          field: "user_id",
          description: "Associated user identifier",
          required: true,
        },
      ],
    });
  }
}
