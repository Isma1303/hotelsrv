export interface IRating {
  rating_id: number;
  score: number;
  comment: string;
  room_id: number;
}

export interface IRatingNew extends Omit<IRating, "rating_id"> {}
export interface IRatingUpdate extends Partial<IRatingNew> {}
