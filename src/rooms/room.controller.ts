import * as express from "express";
import { Controller } from "../system/controller.ts";
import type { IRoom, IRoomNew, IRoomUpdate } from "./room.interface.ts";
import { RoomModel } from "./room.model.ts";

export class RoomController extends Controller<
  IRoom,
  IRoomNew,
  IRoomUpdate,
  RoomModel
> {
  constructor() {
    super(new RoomModel());
  }

  public async roomsByHotel(req: express.Request) {
    try {
      const { hotel_id } = req.params;
      if (hotel_id === undefined || !hotel_id) {
        return this.failure<null>(null, "hotel_id is required", 400);
      }

      const rooms = await this.model.roomsByHotel(hotel_id);
      return this.success<IRoom[]>(rooms);
    } catch (error) {
      return this.failure<null>(error);
    }
  }

  public async createRoom(req: express.Request) {
    try {
      const {
        hotel_id,
        room_number,
        room_type,
        price,
        is_available,
        description,
        image_url,
        site_url,
      } = req.body;

      if (!hotel_id) {
        return this.failure<null>(null, "hotel_id es requerido", 400);
      }

      const roomData: IRoomNew = {
        room_number,
        room_type,
        price,
        is_available: is_available ?? 1,
        description,
        image_url,
        site_url,
      };

      const createdRoom = await this.model.create(roomData);
      if (!createdRoom) {
        return this.failure<null>(null, "Error al crear la habitación", 500);
      }

      await this.model.saveRoomHotel(hotel_id, createdRoom.room_id);

      return this.success(
        {
          ...createdRoom,
          hotel_id,
        },
        201
      );
    } catch (error) {
      return this.failure<null>(error);
    }
  }
}
