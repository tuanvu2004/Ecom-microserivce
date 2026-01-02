import { z } from "zod";

export interface CustomJwtSessionClaims {
  metadata?: {
    role?: "user" | "admin";
  };
}

export const UserFormSchema = z.object({
  firstName: z.string().min(2, { message: "Họ phải có ít nhất 2 ký tự!" }),

  lastName: z.string().min(2, { message: "Tên phải có ít nhất 2 ký tự!" }),

  username: z.string().min(3, { message: "Username phải từ 3 ký tự!" }),

  email: z.string().email({ message: "Email không hợp lệ!" }),

  password: z.string().min(8, { message: "Mật khẩu tối thiểu 8 ký tự!" }),
});

export type UserFormValues = z.infer<typeof UserFormSchema>;
