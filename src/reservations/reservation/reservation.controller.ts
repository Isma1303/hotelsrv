import { Controller } from "../../system/controller.ts";
import * as excel4node from "excel4node";
import type {
  IReservation,
  IReservationNew,
  IReservationUpdate,
} from "./reservation.interface.ts";
import { ReservationModel } from "./reservation.model.ts";
import { reservationTemplate } from "../../system/excel/reservation.template.ts";

export class ReservationController extends Controller<
  IReservation,
  IReservationNew,
  IReservationUpdate
> {
  constructor() {
    super(new ReservationModel());
  }
  model = new ReservationModel();

  public async generateReservationTemplate() {
    try {
      const workbook = reservationTemplate();
      return workbook;
    } catch (error) {}
  }

  async getLastReservations() {
    try {
      const data = await this.model.lastReservations();
      return data;
    } catch (error: any) {
      return {
        statusCode: 404,
        message: `Error fetching last reservations: ${error.message}`,
      };
    }
  }
}
