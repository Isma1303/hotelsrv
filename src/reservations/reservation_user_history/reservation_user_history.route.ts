import { Router } from "express";
import type { Request, Response } from "express";
import { ReservationHistoryController } from "./reservation_user_history.controller.ts";

const router = Router();
const endpoint = "/reservation-user-history";
const controller = new ReservationHistoryController();

router.get("/", async (req: Request, res: Response) => {
  const result = await controller.getAll(req);
  res.status(result.status).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await controller.getById(req);
  res.status(result.status).json(result);
});

router.get("/user/:user_id", async (req: Request, res: Response) => {
  const result = await controller.getReservationHistory(req);
  res.status(200).json(result);
});

router.post("/", async (req: Request, res: Response) => {
  const result = await controller.create(req);
  res.status(result.status).json(result);
});

router.put("/:id", async (req: Request, res: Response) => {
  const result = await controller.update(req);
  res.status(result.status).json(result);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const result = await controller.delete(req);
  res.status(result.status).json(result);
});

export const reservationUserHistoryRoute = { router, endpoint };

export default reservationUserHistoryRoute;
