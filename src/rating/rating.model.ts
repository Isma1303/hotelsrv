import { Model } from "../system/model.ts";
import type { IRating, IRatingNew, IRatingUpdate } from "./rating.interface.ts";

export class RatingModel extends Model<IRating, IRatingNew, IRatingUpdate> {
  constructor() {
    super({
      schemaName: "hotel",
      tableName: "rating",
      primaryKey: "rating_id",
      fields: [
        {
          field: "rating_id",
          description: "Rating unique identifier",
          required: false,
        },
        {
          field: "score",
          description: "Rating score",
          required: true,
        },
        {
          field: "comment",
          description: "Rating comment",
          required: true,
        },
        {
          field: "room_id",
          description: "Associated room identifier",
          required: true,
        },
      ],
    });
  }
}
