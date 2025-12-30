import { Controller } from "../../system/controller.ts";
import type {
  IQuoteStatus,
  IQuoteStatusNew,
  IQuoteStatusUpdate,
} from "./quote_status.interface.ts";
import { QuoteStatusModel } from "./quote_status.model.ts";

export class QuoteStatusController extends Controller<
  IQuoteStatus,
  IQuoteStatusNew,
  IQuoteStatusUpdate
> {
  constructor() {
    super(new QuoteStatusModel());
  }
}
