import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../database/prisma";
import { AppError } from "@/utils/AppError";

class UserController {
  async create(request: Request, response: Response) {
    const userSchema = z.object({
      name: z.string().max(200),
      email: z.email().max(255),
      role: z.preprocess(
        (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
        z.enum(["CUSTOMER", "SALES"]).default("CUSTOMER")
      ),
      password: z.string().min(6).max(255)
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

    // Implements Validation and User Creation Logic Here

    const user = await prisma.user.create({
      data: {
        name: name,
        email: email,
        role: role,
        password: password
      }
    });

    return response.status(201).json({ message: "User created successfully", user });
  }
}

export { UserController };
