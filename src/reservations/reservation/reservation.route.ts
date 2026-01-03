import { Router } from "express";
import type { Request, Response } from "express";
import { ReservationController } from "./reservation.controller.ts";

const router = Router();
const endpoint = "/reservation";
const controller = new ReservationController();

router.get("/template", async (req: Request, res: Response) => {
  const workbook = await controller.generateReservationTemplate();
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="reservation_template.xlsx"'
  );
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  workbook!.write("reservation_template.xlsx");
});

router.get("/", async (req: Request, res: Response) => {
  const result = await controller.getAll(req);
  res.status(result.status).json(result);
});

router.get("/detail/:reservation_id", async (req: Request, res: Response) => {
  const result = await controller.getReservationDetail(req);
  res.status(200).json(result);
});

router.get("/last-reservations", async (req: Request, res: Response) => {
  const result = await controller.getLastReservations();
  res.status(200).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await controller.getById(req);
  res.status(result.status).json(result);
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

export const reservationRoute = { router, endpoint };

export default reservationRoute;
