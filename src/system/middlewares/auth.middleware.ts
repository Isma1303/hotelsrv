import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { config } from "../configs/config.ts";
import { RoleModel } from "../../roles/role.model.ts";
import { UserModel } from "../../users/user.model.ts";

export type AllowedRole = number | string;

export interface AuthenticatedUser {
  userId: number;
  roleId: number;
  roleName?: string;
}

declare module "express-serve-static-core" {
  interface Request {
    user?: AuthenticatedUser | any;
  }
}

type RequestWithCookies = Request & {
  cookies?: Record<string, string | undefined>;
};

const getTokenFromHeader = (authorization?: string): string | null => {
  if (!authorization) {
    return null;
  }
  const [scheme, value] = authorization.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !value) {
    return null;
  }
  return value.trim();
};

const extractToken = (req: Request): string | null => {
  const headerToken = getTokenFromHeader(req.headers.authorization);
  if (headerToken) {
    return headerToken;
  }
  const cookieToken = (req as RequestWithCookies).cookies?.token;
  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }
  return null;
};

const normalizeRoles = (roles: AllowedRole[]): AllowedRole[] =>
  roles.map((role) =>
    typeof role === "string" ? role.trim().toLowerCase() : role
  );

export const authMiddleware =
  (roleConfig?: AllowedRole | AllowedRole[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const allowedRoles: AllowedRole[] = roleConfig
      ? Array.isArray(roleConfig)
        ? roleConfig
        : [roleConfig]
      : [];

    const normalizedAllowedRoles = normalizeRoles(allowedRoles);

    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({
        message: "Token de acceso no proporcionado",
      });
    }

    let decoded: JwtPayload | string;
    try {
      decoded = jwt.verify(token, config.secret.secretKey as string);
    } catch (error) {
      return res.status(403).json({ message: "Token inválido" });
    }

    if (!decoded || typeof decoded === "string") {
      return res.status(403).json({ message: "Token inválido" });
    }

    const userIdValue =
      decoded.id ?? decoded.userId ?? decoded.sub ?? decoded.userid;
    const userId = Number(userIdValue);
    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(403).json({ message: "Token inválido" });
    }

    try {
      const userModel = new UserModel();
      const user = await userModel.findById(userId);
      if (!user) {
        return res.status(401).json({ message: "Usuario no encontrado" });
      }

      const roleModel = new RoleModel();
      const role = await roleModel.findById(user.role_id);
      const roleName = role?.role_nm;
      const normalizedRoleName = roleName?.trim().toLowerCase();

      req.user = {
        userId: user.user_id,
        roleId: user.role_id,
        roleName,
      };

      if (normalizedAllowedRoles.length > 0) {
        const hasRole = normalizedAllowedRoles.some((allowed) => {
          if (typeof allowed === "number") {
            return allowed === user.role_id;
          }
          return allowed === normalizedRoleName;
        });

        if (!hasRole) {
          return res.status(403).json({
            message: "No tienes permisos para acceder a este recurso",
          });
        }
      }

      return next();
    } catch (error) {
      console.error("Error en authMiddleware:", error);
      return res.status(500).json({
        message: "Error interno al validar credenciales",
      });
    }
  };
