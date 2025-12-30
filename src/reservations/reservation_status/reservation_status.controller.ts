import { Controller } from "../../system/controller.ts";
import type {
  IReservationStatus,
  IReservationStatusNew,
  IReservationStatusUpdate,
} from "./reservation_status.interface.ts";
import { ReservationStatusModel } from "./reservation_status.model.ts";

export class ReservationStatusController extends Controller<
  IReservationStatus,
  IReservationStatusNew,
  IReservationStatusUpdate
> {
  constructor() {
    super(new ReservationStatusModel());
  }
}
