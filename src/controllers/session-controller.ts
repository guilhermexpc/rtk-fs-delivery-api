import { Request, Response } from "express";
import { prisma } from "../database/prisma";
import { compare } from "bcrypt";
import { z } from "zod";

import { AppError } from "@/utils/AppError";

class SessionController {
  async create(request: Request, response: Response) {
    const sessionSchema = z.object({
      email: z.email().max(255),
      password: z.string().max(72)
    });

    const { email, password } = sessionSchema.parse(request.body);

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (!user) {
      throw new AppError("Email or password is invalid", 404);
    }

    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
      throw new AppError("Email or password is invalid", 404);
    }

    return response.status(200).json({ message: "Session created successfully", user });
  }
}

export { SessionController };
