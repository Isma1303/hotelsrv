export interface IQuoteStatus {
  quote_status_id: number;
  quote_status_nm: string;
  icon: string;
}

export interface IQuoteStatusNew
  extends Omit<IQuoteStatus, "quote_status_id"> {}

export interface IQuoteStatusUpdate
  extends Partial<Omit<IQuoteStatus, "quote_status_id">> {}
