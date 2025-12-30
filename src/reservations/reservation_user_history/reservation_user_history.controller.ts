import * as express from "express";
import { Controller } from "../../system/controller.ts";
import type {
  IReservationHistory,
  IReservationHistoryNew,
  IReservationHistoryUpdate,
} from "./reservation_user_history.interface.ts";
import { ReservationHistoryModel } from "./reservation_user_history.model.ts";

export class ReservationHistoryController extends Controller<
  IReservationHistory,
  IReservationHistoryNew,
  IReservationHistoryUpdate
> {
  constructor() {
    super(new ReservationHistoryModel());
  }
  model = new ReservationHistoryModel();

  async getReservationHistory(req: express.Request) {
    try {
      const userId = Number(req.params.user_id);
      const data = await this.model.reservationUserHistoryId(userId);
      return data;
    } catch (error: any) {
      return {
        message: `Error fetching reservation history: ${error.message}`,
      };
    }
  }
}
