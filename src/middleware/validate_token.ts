import jwt, { JwtPayload, VerifyErrors } from "jsonwebtoken";
import { config } from "../system/configs/config.ts";
import { Request, Response, NextFunction } from "express";

declare module "express-serve-static-core" {
  interface Request {
    user?: any;
    client?: any;
  }
}

export const authRequire = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { token } = req.cookies;
  if (!token)
    return res.status(400).json({
      message:
        "Acceso no autorizado, inicia sesion para obtener un token de acceso",
    });

  jwt.verify(
    token,
    config.secret.secretKey as string,
    (err: VerifyErrors | null, decoded: JwtPayload | string | undefined) => {
      if (err) return res.status(403).json({ message: "token invalido" });
      req.user = decoded;
      next();
    }
  );
};
