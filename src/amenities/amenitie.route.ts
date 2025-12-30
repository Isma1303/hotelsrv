import { Router } from "express";
import type { Request, Response } from "express";
import { AmenitieController } from "./amenitie.controller.ts";

const router = Router();
const endpoint = "/amenities";
const controller = new AmenitieController();

router.get("/", async (req: Request, res: Response) => {
  const result = await controller.getAll(req);
  res.status(result.status).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await controller.getById(req);
  res.status(result.status).json(result);
});

router.post("/room-amenities", async (req: Request, res: Response) => {
  const result = await controller.createRoomAmenities(req);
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

export const amenitieRoute = { router, endpoint };

export default amenitieRoute;
