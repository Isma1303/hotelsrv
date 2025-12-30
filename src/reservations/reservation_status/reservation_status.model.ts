import { Model } from "../../system/model.ts";
import type {
  IReservationStatus,
  IReservationStatusNew,
  IReservationStatusUpdate,
} from "./reservation_status.interface.ts";

export class ReservationStatusModel extends Model<
  IReservationStatus,
  IReservationStatusNew,
  IReservationStatusUpdate
> {
  constructor() {
    super({
      tableAlias: "rs",
      schemaName: "reservations",
      tableName: "reservation_status",
      fields: [
        {
          field: "reservation_status_id",
          description: "Reservation status unique identifier",
          required: false,
        },
        {
          field: "reservation_status_nm",
          description: "Name of the reservation status",
          required: true,
        },
        {
          field: "icon",
          description: "Icon representing the reservation status",
          required: true,
        },
      ],
    });
  }
}
