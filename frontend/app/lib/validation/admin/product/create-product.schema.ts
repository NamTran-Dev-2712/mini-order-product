import z from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .min(1, "Tên sản phẩm là bắt buộc")
    .max(200, "Tên sản phẩm không quá 200 ký tự"),
  slug: z
    .string()
    .min(1, "Slug là bắt buộc")
    .max(200, "Slug không quá 200 ký tự"),
  description: z.string().optional(),
  categoryId: z
    .number()
    .min(1, "Vui lòng chọn danh mục con (danh mục cuối cùng)")
    .optional(),
  price: z.number().min(0, "Giá phải lớn hơn 0"),
  stockQuantity: z.number().min(0, "Số lượng tồn kho phải lớn hơn hoặc bằng 0"),
  isActive: z.boolean(),
  images: z.string().min(1, "Vui lòng tải lên hình ảnh sản phẩm"),
});

export type ProductFormValues = z.infer<typeof createProductSchema>;
