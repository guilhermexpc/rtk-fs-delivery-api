import { SignOptions } from "jsonwebtoken";
import { env } from "@/env";

export const authConfig = {
  jwt: {
    secret: env.AUTH_SECRET,
    expiresIn: "30min" as SignOptions["expiresIn"]
  }
};
