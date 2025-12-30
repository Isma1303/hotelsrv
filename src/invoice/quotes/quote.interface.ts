export interface IQuote {
  quote_id: number;
  user_id: number;
  quote_status_id: number;
  hotel_id: number;
  room_id: number;
  check_in: string;
  check_out: string;
  total_amount: number;
}

export interface IQuoteNew extends Omit<IQuote, "quote_id"> {}
export interface IQuoteUpdate extends Partial<IQuoteNew> {}
