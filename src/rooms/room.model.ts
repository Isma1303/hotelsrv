import knexConfig from "../system/configs/knex.ts";
import { Model } from "../system/model.ts";
import type { IRoom, IRoomNew, IRoomUpdate } from "./room.interface.ts";

export class RoomModel extends Model<IRoom, IRoomNew, IRoomUpdate> {
  constructor() {
    super({
      schemaName: "hotel",
      tableName: "rooms",
      primaryKey: "room_id",
      tableAlias: "hr",
      fields: [
        {
          field: "room_id",
          description: "Unique identifier for the room",
          required: false,
        },
        {
          field: "room_number",
          description: "The number assigned to the room",
          required: true,
        },
        {
          field: "room_type",
          description: "Type of the room (e.g., single, double, suite)",
          required: true,
        },
        {
          field: "price",
          description: "Price per night for the room",
          required: true,
        },
        {
          field: "is_available",
          description: "Availability status of the room",
          required: false,
        },

        {
          field: "description",
          description: "Description of the room",
          required: false,
        },
        {
          field: "image_url",
          description: "URL of the room image",
          required: false,
        },
        {
          field: "site_url",
          description: "URL of the room on the website",
          required: false,
        },
        {
          field: "hotel_id",
          description: "Identifier for the hotel the room belongs to",
          required: true,
        },
      ],
    });
  }

  public async roomsByHotel(hotel_id: string): Promise<IRoom[]> {
    try {
      const results = await knexConfig.raw(
        `
        SELET * FROM hotel.rooms 
        WHERE hotel_id = ${hotel_id};
      `
      );
      return results.rows || results;
    } catch (error: any) {
      throw new Error(`Error fetching rooms by hotel: ${error.message}`);
    }
  }
}
