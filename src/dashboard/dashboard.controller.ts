import { Controller } from "../system/controller.ts";
import { HttpStatusCode } from "../system/interface/htttp-status-code.interface.ts";
import type {
  IDashboard,
  IDashboardNew,
  IDashboardUpdate,
} from "./dashboard.interface.ts";
import { DashboardModel } from "./dashboard.model.ts";

export class DashboardController {
  public async getKPIValues() {
    try {
      const model = new DashboardModel();
      const data = await model.getKPIValues();
      return {
        status: HttpStatusCode.OK,
        message: "KPI values fetched successfully",
        data: data,
      };
    } catch (error) {
      return {
        status: HttpStatusCode.INTERNAL_SERVER_ERROR,
        message: "Error fetching KPI values: " + (error as Error).message,
        data: null,
      };
    }
  }
}
