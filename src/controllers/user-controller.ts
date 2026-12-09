import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../database/prisma";
import { UserRole, DeliveryStatus } from "../../generated/prisma/enums";
import bcrypt from "bcrypt";

import { AppError } from "@/utils/AppError";

class UserController {
  async create(request: Request, response: Response) {
    const userSchema = z.object({
      name: z.string().trim().min(3).max(200),
      email: z.email().lowercase().max(255),
      password: z
        .string()
        .min(6)
        .max(72)
        .refine((value) => value.trim().length > 0, {
          message: "Password cannot be empty or contain only spaces"
        }),
      role: z.preprocess(
        (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
        z.enum([UserRole.CUSTOMER, UserRole.SALES]).default(UserRole.CUSTOMER)
      )
    });

    const { name, email, role, password } = userSchema.parse(request.body);

    const userExists = await prisma.user.findUnique({
      where: {
        email
      }
    });

    if (userExists) {
      throw new AppError("User already exists - try new email", 409);
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await prisma.user.create({
      data: {
        name: name,
        email: email,
        role: role,
        password: hashedPassword
      }
    });

    const { password: _, ...userWithoutPassword } = newUser;

    return response.status(201).json({ message: "User created successfully", userWithoutPassword });
  }
}

export { UserController };
