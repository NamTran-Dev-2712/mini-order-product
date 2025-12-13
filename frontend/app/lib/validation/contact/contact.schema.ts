import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Tên là bắt buộc")
    .min(2, "Tên phải có ít nhất 2 ký tự")
    .max(100, "Tên không được vượt quá 100 ký tự"),
  email: z.string().min(1, "Email là bắt buộc").email("Email không hợp lệ"),
  phone: z
    .string()
    .min(1, "Số điện thoại là bắt buộc")
    .regex(
      /^(0|\+84)[0-9]{9,10}$/,
      "Số điện thoại không hợp lệ (ví dụ: 0912345678 hoặc +84912345678)",
    ),
  subject: z
    .string()
    .min(1, "Chủ đề là bắt buộc")
    .min(5, "Chủ đề phải có ít nhất 5 ký tự")
    .max(200, "Chủ đề không được vượt quá 200 ký tự"),
  message: z
    .string()
    .min(1, "Nội dung là bắt buộc")
    .min(10, "Nội dung phải có ít nhất 10 ký tự")
    .max(2000, "Nội dung không được vượt quá 2000 ký tự"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
