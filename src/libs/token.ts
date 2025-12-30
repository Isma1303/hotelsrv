import jwt from "jsonwebtoken";
import { config } from "../system/configs/config.ts";

export function createAcccesToken(payload: any) {
  return new Promise((resolve, reject) => {
    jwt.sign(
      payload,
      config.secret.secretKey as string,
      {
        expiresIn: "1d",
      },
      (err, token) => {
        if (err) console.log(err);
        resolve(token);
      }
    );
  });
}
