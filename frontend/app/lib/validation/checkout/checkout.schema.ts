import { z } from "zod";

export const checkoutSchema = z.object({
  shippingAddress: z
    .string()
    .min(1, "Địa chỉ giao hàng là bắt buộc")
    .min(10, "Địa chỉ phải có ít nhất 10 ký tự")
    .max(500, "Địa chỉ không được vượt quá 500 ký tự"),
  phone: z
    .string()
    .min(1, "Số điện thoại là bắt buộc")
    .regex(
      /^(0|\+84)[0-9]{9,10}$/,
      "Số điện thoại không hợp lệ (ví dụ: 0912345678 hoặc +84912345678)",
    ),
  note: z
    .string()
    .max(1000, "Ghi chú không được vượt quá 1000 ký tự")
    .optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
