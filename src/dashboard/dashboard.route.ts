import { Router } from "express";
import type { Request, Response } from "express";
import { DashboardController } from "./dashboard.controller.ts";

const router = Router();
const endpoint = "/dashboard";
const controller = new DashboardController();

router.get("/kpi-values", async (req: Request, res: Response) => {
  const result = await controller.getKPIValues();
  res.status(result.status).json(result);
});

export const dashboardRoute = { router, endpoint };

export default dashboardRoute;
