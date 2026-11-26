import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
    email: z.string().trim().email({ message: "Please provide a valid email address"}).toLowerCase(),
    password: z.string().min(12, { message: "Password must be at least 12 characters" }).max(128, { message: "Password must be less than 128 characters" })
}).strict();