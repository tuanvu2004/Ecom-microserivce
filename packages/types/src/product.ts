import type { Product, Category } from "@repo/product-db";
import { z } from "zod";

export type ProductType = Product;
export type ProductsType = ProductType[];

export type StripeProductType = {
  id: string;
  name: string;
  price: number;
};

export type CategoryType = Category;

export const CategoryformSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .min(1, { message: "Name is required" }),
  slug: z
    .string({ message: "Slug is required" })
    .min(1, { message: "Slug is required" }),
});

export type CategoryFormValues = z.infer<typeof CategoryformSchema>;

export const productFormSchema = z.object({
  name: z.string().min(2, "Tên sản phẩm quá ngắn"),
  code: z.string().min(1, "Mã SKU là bắt buộc"),
  price: z.coerce.number().min(0, "Giá không được âm"),
  compareAtPrice: z.coerce.number().optional().nullable(),
  description: z.string().min(10, "Mô tả cần ít nhất 10 ký tự"),
  categorySlug: z.string().min(1, "Vui lòng chọn danh mục"),
  images: z.object({
    main: z.string().url("Vui lòng nhập URL ảnh hợp lệ"),
    gallery: z.array(z.string()).optional(),
  }),
  features: z.array(
    z.object({
      key: z.string().min(1, "Tên thông số không được trống"),
      value: z.string().min(1, "Giá trị không được trống"),
    })
  ).optional(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;