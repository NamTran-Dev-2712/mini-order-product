import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Username phải có ít nhất 3 ký tự")
    .max(20, "Username không được vượt quá 20 ký tự")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username chỉ được chứa chữ cái, số và dấu gạch dưới",
    ),

  password: z
    .string()
    .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
    .regex(/[A-Z]/, "Mật khẩu phải có ít nhất 1 chữ hoa")
    .regex(/[a-z]/, "Mật khẩu phải có ít nhất 1 chữ thường")
    .regex(/[0-9]/, "Mật khẩu phải có ít nhất 1 số")
    .regex(
      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
      "Mật khẩu phải có ít nhất 1 ký tự đặc biệt",
    ),
});

export type LoginSchema = z.infer<typeof loginSchema>;
