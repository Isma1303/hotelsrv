import { Model } from "../../system/model.ts";
import type { IQuote, IQuoteNew, IQuoteUpdate } from "./quote.interface.ts";

export class QuoteModel extends Model<IQuote, IQuoteNew, IQuoteUpdate> {
  constructor() {
    super({
      tableName: "quotes",
      tableAlias: "q",
      primaryKey: "quote_id",
      fields: [
        {
          field: "quote_id",
          description: "Quote ID",
          required: false,
        },
        {
          field: "user_id",
          description: "User ID",
          required: true,
        },
        {
          field: "quote_status_id",
          description: "Quote Status ID",
          required: true,
        },
        {
          field: "hotel_id",
          description: "Hotel ID",
          required: true,
        },
        {
          field: "room_id",
          description: "Room ID",
          required: true,
        },
        {
          field: "check_in",
          description: "Check-in date",
          required: true,
        },
        {
          field: "check_out",
          description: "Check-out date",
          required: true,
        },
        {
          field: "total_amount",
          description: "Total amount",
          required: true,
        },
      ],
    });
  }
}
