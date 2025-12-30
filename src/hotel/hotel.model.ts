import { Model } from "../system/model.ts";
import type { IHotel, INewHotel, IUpdateHotel } from "./hotel.interface.ts";

export class HotelModel extends Model<IHotel, INewHotel, IUpdateHotel> {
  constructor() {
    super({
      schemaName: "hotel",
      tableName: "hotels",
      primaryKey: "hotel_id",
      fields: [
        {
          field: "hotel_id",
          description: "Hotel's unique identifier",
          required: false,
        },
        {
          field: "hotel_name",
          description: "Hotel's name",
          required: true,
        },
        {
          field: "address",
          description: "Hotel's address",
          required: true,
        },
        {
          field: "city",
          description: "Hotel's city",
          required: true,
        },
        {
          field: "country",
          description: "Hotel's country",
          required: true,
        },
        {
          field: "image_url",
          description: "URL of the hotel's image",
          required: false,
        },
      ],
    });
  }
}
