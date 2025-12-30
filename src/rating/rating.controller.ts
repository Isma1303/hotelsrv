import { Controller } from "../system/controller.ts";
import type { IRating, IRatingNew, IRatingUpdate } from "./rating.interface.ts";
import { RatingModel } from "./rating.model.ts";

export class RatingController extends Controller<
  IRating,
  IRatingNew,
  IRatingUpdate
> {
  constructor() {
    super(new RatingModel());
  }
}
