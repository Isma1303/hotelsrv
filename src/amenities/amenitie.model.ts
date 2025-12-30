import knexConfig from "../system/configs/knex.ts";
import { Model } from "../system/model.ts";
import type {
  IAmenitie,
  IAmenitieNew,
  IAmenitieRoom,
  IAmenitieUpdate,
} from "./amenitie.interface.ts";

export class AmenitieModel extends Model<
  IAmenitie,
  IAmenitieNew,
  IAmenitieUpdate
> {
  constructor() {
    super({
      schemaName: "hotel",
      tableName: "amenities",
      primaryKey: "amenitie_id",
      tableAlias: "ha",
      fields: [
        {
          field: "amenitie_id",
          description: "Unique identifier for the amenitie",
          required: false,
        },
        {
          field: "amenitie_nm",
          description: "Name of the amenitie",
          required: true,
        },
      ],
    });
  }

  public async createRoomAmenities(roomAmenities: IAmenitieRoom[]) {
    try {
      const saveAmenitiesRoom = await knexConfig(
        "hotel.amenities_rooms"
      ).insert(roomAmenities);
      return saveAmenitiesRoom;
    } catch (error) {
      throw new Error(`Error creating room amenities: ${error}`);
    }
  }
}
