export interface IAmenitie {
  amenitie_id: number;
  amenitie_nm: string;
}

export interface IAmenitieNew extends Omit<IAmenitie, "amenitie_id"> {}
export interface IAmenitieUpdate extends Partial<IAmenitie> {}

export interface IAmenitieRoom {
  amenity_id: number;
  room_id: number;
}
