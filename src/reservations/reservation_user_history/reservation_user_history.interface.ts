export interface IReservationHistory {
  reservation_user_history_id: number;
  reservation_id: number;
}

export interface IReservationHistoryNew
  extends Omit<IReservationHistory, "reservation_user_history_id"> {}
export interface IReservationHistoryUpdate
  extends Partial<IReservationHistory> {}
