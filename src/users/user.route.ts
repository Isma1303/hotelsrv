import { Router } from "express";
import type { Request, Response } from "express";
import { UserController } from "./user.controller.ts";
import { authMiddleware } from "../system/middlewares/auth.middleware.ts";

const router = Router();

const endpoint = "/users";
const controller = new UserController();

router.post("/register", async (req: Request, res: Response) => {
  const result = await controller.register(req);
  res.status(result.status).json(result);
});

router.post("/login", async (req: Request, res: Response) => {
  const result = await controller.login(req, res);
  res.status(result.status).json(result);
});

router.post("/logout", async (req: Request, res: Response) => {
  const result = await UserController.logout(res);
  res.status(result.status).json(result);
});

router.use(authMiddleware());

router.get("/", async (req: Request, res: Response) => {
  const result = await controller.getAll(req);
  res.status(result.status).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await controller.getById(req);
  res.status(result.status).json(result);
});

router.get("/profile/:user_id", async (req: Request, res: Response) => {
  const result = await controller.userProfile(req);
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

export const userRoute = { router, endpoint };

export default userRoute;
