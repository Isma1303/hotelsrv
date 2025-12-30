import { Model } from "../../system/model.ts";
import type {
  IQuoteStatus,
  IQuoteStatusNew,
  IQuoteStatusUpdate,
} from "./quote_status.interface.ts";

export class QuoteStatusModel extends Model<
  IQuoteStatus,
  IQuoteStatusNew,
  IQuoteStatusUpdate
> {
  constructor() {
    super({
      schemaName: "invoice",
      tableName: "quote_status",
      primaryKey: "quote_status_id",
      fields: [
        {
          field: "quote_status_id",
          description: "Quote Status ID",
          required: false,
        },
        {
          field: "quote_status_nm",
          description: "Quote Status Name",
          required: true,
        },
        {
          field: "icon",
          description: "Icon",
          required: true,
        },
      ],
    });
  }
}
