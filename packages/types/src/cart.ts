import type { Product } from "@repo/product-db";
import { z } from "zod";

export type CartItemType = Product & {
  quantity: number;
};
export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, "*Vui lòng nhập dữ liệu!"),
  email: z
  .string()
  .min(1, "*Vui lòng nhập email!")
  .email("*Email phải có dạng như you@gmail.com!"),
  phone: z
    .string()
    .min(7, "*Vui lòng nhập số điện thoại hợp lệ!")
    .max(11, "*Vui lòng nhập số điện thoại hợp lệ!")
    .regex(/^\d+$/, "*Vui lòng nhập số điện thoại hợp lệ!"),

  address: z.string().min(1, "*Vui lòng nhập dữ liệu!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export type CartStoreStateType = {
  cart: CartItemType[];
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;

  updateQuantity: (productId: number | string, quantity: number) => void;
};
