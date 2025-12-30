import { Controller } from "../../system/controller.ts";
import type { IQuote, IQuoteNew, IQuoteUpdate } from "./quote.interface.ts";
import { QuoteModel } from "./quote.model.ts";

export class QuoteController extends Controller<
  IQuote,
  IQuoteNew,
  IQuoteUpdate
> {
  constructor() {
    super(new QuoteModel());
  }
}
