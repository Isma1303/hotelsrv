import knexConfig from "../../system/configs/knex.ts";
import { Model } from "../../system/model.ts";
import type {
  IReservationHistory,
  IReservationHistoryNew,
  IReservationHistoryUpdate,
} from "./reservation_user_history.interface.ts";

export class ReservationHistoryModel extends Model<
  IReservationHistory,
  IReservationHistoryNew,
  IReservationHistoryUpdate
> {
  protected pool() {
    const builder = knexConfig(this.tableName);
    const scoped = this.schemaName
      ? builder.withSchema(this.schemaName)
      : builder;
    return this.tableAlias ? scoped.as(this.tableAlias) : scoped;
  }
  constructor() {
    super({
      tableName: "reservation_user_history",
      primaryKey: "reservation_user_history_id",
      schemaName: "reservations",
      fields: [
        {
          field: "reservation_user_history_id",
          description: "Reservation User History ID",
          required: true,
        },
        {
          field: "reservation_id",
          description: "Reservation ID",
          required: true,
        },
      ],
    });
  }

  reservationUserHistoryId(user_id: number) {
    try {
      const query = this.pool()
        .select("*")
        .from(`${this.schemaName}.${this.tableName}`)
        .where("user_id", user_id);
      return query;
    } catch (error: any) {
      throw new Error(`Error fetching reservation history: ${error.message}`);
    }
  }
}
