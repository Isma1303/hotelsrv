import * as express from "express";
import { Controller } from "../system/controller.ts";
import type {
  IAmenitie,
  IAmenitieNew,
  IAmenitieRoom,
  IAmenitieUpdate,
} from "./amenitie.interface.ts";
import { AmenitieModel } from "./amenitie.model.ts";

export class AmenitieController extends Controller<
  IAmenitie,
  IAmenitieNew,
  IAmenitieUpdate
> {
  constructor() {
    super(new AmenitieModel());
  }

  public async createRoomAmenities(req: express.Request) {
    const amenitieModel = this.model as AmenitieModel;
    try {
      const roomAmenities: IAmenitieRoom[] = req.body as IAmenitieRoom[];
      await amenitieModel.createRoomAmenities(roomAmenities);
    } catch (error) {}
  }
}
