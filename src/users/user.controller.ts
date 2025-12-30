import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { Controller } from "../system/controller.ts";
import { HttpStatusCode } from "../system/interface/htttp-status-code.interface.ts";
import type { IUser, IUserNew, IUserUpdate } from "./user.interface.ts";
import { UserModel } from "./user.model.ts";
import { createAcccesToken } from "../libs/token.ts";
import { ProfileModel } from "../profile/profile.model.ts";

export class UserController extends Controller<
  IUser,
  IUserNew,
  IUserUpdate,
  UserModel
> {
  constructor() {
    super(new UserModel());
  }

  async register(req: Request) {
    const profileModel = new ProfileModel();
    try {
      const user: IUserNew = req.body;

      if (!user.user_nm) {
        return this.failure<null>(
          null,
          "El nombre de usuario es obligatorio",
          HttpStatusCode.BAD_REQUEST
        );
      }

      let decodedPassword: string;
      try {
        decodedPassword = atob(user.password);
      } catch (error) {
        decodedPassword = user.password;
      }

      const passwordHash = await bcrypt.hash(decodedPassword, 10);

      const register = await this.model.create({
        ...user,
        password: passwordHash,
      });

      if (!register) {
        return this.failure<null>(
          null,
          "No se pudo crear el usuario",
          HttpStatusCode.INTERNAL_SERVER_ERROR
        );
      }

      if (!register.user_id) {
        return this.failure<null>(
          null,
          "El usuario no tiene ID",
          HttpStatusCode.INTERNAL_SERVER_ERROR
        );
      }

      try {
        await profileModel.create({
          first_name: register.user_nm,
          last_name: "",
          phone_number: "",
          user_id: register.user_id,
          avatar: "",
        });
      } catch (profileError) {
        console.error("Error creando perfil:", profileError);
        return this.failure<null>(
          profileError,
          "Usuario creado pero hubo error al crear el perfil",
          HttpStatusCode.INTERNAL_SERVER_ERROR
        );
      }

      const { password: _, ...safeUser } = register;
      return this.success(safeUser, HttpStatusCode.CREATED);
    } catch (error) {
      return this.failure<null>(error);
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body ?? {};
      if (!email || !password) {
        return this.failure<null>(
          null,
          "Email and password are required",
          HttpStatusCode.BAD_REQUEST
        );
      }

      const user = await this.model.findByEmail(email);
      if (!user) {
        return this.failure<null>(
          null,
          "Credenciales invalidas, intente de nuevo",
          HttpStatusCode.UNAUTHORIZED
        );
      }

      let decodedPassword: string;
      try {
        decodedPassword = atob(password);
      } catch (error) {
        decodedPassword = password;
      }

      const isValid = await bcrypt.compare(decodedPassword, user.password);
      if (!isValid) {
        return this.failure<null>(
          null,
          "Credeniciales invalidas, intente de nuevo",
          HttpStatusCode.UNAUTHORIZED
        );
      }

      const { password: _, ...safeUser } = user;
      const token = String(
        await createAcccesToken({
          id: user.user_id,
        })
      );

      res.cookie("token", token);
      return this.success(HttpStatusCode.OK);
    } catch (error) {
      return this.failure<null>(error);
    }
  }

  static async logout(res: Response) {
    res.cookie("token", "", { expires: new Date(0) });
    return {
      status: HttpStatusCode.OK,
      message: "Sesion cerrada exitosamente",
      data: null,
      ok: true,
    };
  }

  async userProfile(req: Request) {
    try {
      const user_id = Number(req.params.user_id);

      const result = await this.model.userProfile(user_id);

      return {
        status: HttpStatusCode.OK,
        message: "User profile fetched successfully",
        data: result,
        ok: true,
      };
    } catch (error) {
      return this.failure<null>(error);
    }
  }

  async updateUserProfile(user_id: number) {
    try {
    } catch (error) {}
  }
}
