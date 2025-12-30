import { Controller } from "../system/controller.ts";
import type { IHotel, INewHotel, IUpdateHotel } from "./hotel.interface.ts";
import { HotelModel } from "./hotel.model.ts";

export class HotelController extends Controller<
  IHotel,
  INewHotel,
  IUpdateHotel
> {
  constructor() {
    super(new HotelModel());
  }
}
