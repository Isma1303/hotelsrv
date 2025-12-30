import { Router } from "express";
import type { Request, Response } from "express";
import { RoleController } from "./role.controller.ts";

const router = Router();
const endpoint = "/role";
const controller = new RoleController();

router.get("/", async (req: Request, res: Response) => {
  const result = await controller.getAll(req);
  res.status(result.status).json(result);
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

export const roleRoute = { router, endpoint };

export default roleRoute;
