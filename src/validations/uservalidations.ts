"use client";
import { email, z } from "zod";

export const uservalidations = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, { message: "The password most have at least 8 caracters" }),
});
