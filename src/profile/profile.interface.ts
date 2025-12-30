export interface IProfile {
  profile_id: number;
  first_name: string;
  last_name: string;
  phone_number: string;
  user_id: number;
  avatar: string;
}

export interface IProfileNew extends Omit<IProfile, "profile_id"> {}
export interface IProfileUpdate extends Partial<IProfileNew> {}
