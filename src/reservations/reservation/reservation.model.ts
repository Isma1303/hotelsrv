import knexConfig from "../../system/configs/knex.ts";
import { Model } from "../../system/model.ts";
import type {
  IReservation,
  IReservationNew,
  IReservationUpdate,
} from "./reservation.interface.ts";

export class ReservationModel extends Model<
  IReservation,
  IReservationNew,
  IReservationUpdate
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
      schemaName: "reservations",
      tableName: "reservation",
      primaryKey: "reservation_id",
      tableAlias: "r",
      fields: [
        {
          field: "reservation_id",
          description: "Reservation unique identifier",
          required: false,
        },
        {
          field: "reservation_number",
          description: "Unique reservation number",
          required: true,
        },
        {
          field: "user_id",
          description: "Identifier for the user who made the reservation",
          required: true,
        },
        {
          field: "hotel_id",
          description: "Identifier for the hotel where the reservation is made",
          required: true,
        },
        {
          field: "room_id",
          description: "Identifier for the room reserved",
          required: true,
        },
        {
          field: "check_in",
          description: "Check-in date for the reservation",
          required: true,
        },
        {
          field: "check_out",
          description: "Check-out date for the reservation",
          required: true,
        },
        {
          field: "reservation_status_id",
          description: "Status identifier for the reservation",
          required: true,
        },
        {
          field: "total",
          description: "Total price for the reservation",
          required: true,
        },
      ],
    });
  }

  lastReservations() {
    try {
      return this.pool()
        .select(
          "r.reservation_id",
          "r.reservation_number",
          "r.user_id",
          "r.hotel_id",
          "r.check_in",
          "r.check_out",
          "rs.reservation_status_nm",
          "rs.icon",
          "r.total"
        )
        .from("reservation as r")
        .leftJoin(
          "reservation_status as rs",
          "r.reservation_status_id",
          "rs.reservation_status_id"
        )
        .orderBy("r.created_at", "desc")
        .limit(10);
    } catch (error) {
      throw error;
    }
  }

  reservationDetail(reservation_id: number) {
    try {
      const result = knexConfig.raw(
        `
        SELECT rs.*, 
        h.hotel_name ,
        p.first_name,
        p.last_name,
        p.phone,
        r.room_number, 
        r.room_type,
        rss.reservation_status_nm,
        rss.icon,
        py.payment_method_id,
        py.payment_method_nm
        FROM reservations.reservation rs
        LEFT JOIN hotel.rooms r ON rs.room_id = r.room_id
        LEFT JOIN reservations.reservation_status rss ON rs.reservation_status_id = rss.reservation_status_id
        LEFT JOIN invoice.payment_method py ON rs.payment_method_id = py.payment_method_id
        LEFT JOIN hotel.hotels h ON rs.hotel_id = h.hotel_id
        LEFT JOIN admin.profiles p ON rs.user_id = p.user_id
        WHERE rs.reservation_id = ?
        LIMIT 1
        `,
        [reservation_id]
      );

      return result.then((data) => data.rows[0]);
    } catch (error) {
      throw error;
    }
  }
}
