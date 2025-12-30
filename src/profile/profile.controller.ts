import { Controller } from "../system/controller.ts";
import type {
  IProfile,
  IProfileNew,
  IProfileUpdate,
} from "./profile.interface.ts";
import { ProfileModel } from "./profile.model.ts";

export class ProfileController extends Controller<
  IProfile,
  IProfileNew,
  IProfileUpdate
> {
  constructor() {
    super(new ProfileModel());
  }
}
