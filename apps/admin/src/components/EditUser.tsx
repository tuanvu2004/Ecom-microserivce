"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Họ và tên phải có ít nhất 2 ký tự!" })
    .max(100, { message: "Họ và tên không được quá dài!" }),
  email: z.string().email({ message: "Địa chỉ email không hợp lệ!" }),
  phone: z
    .string()
    .regex(/^0[0-9]{9}$/, { message: "Số điện thoại phải là 10 số bắt đầu bằng 0!" })
    .optional()
    .or(z.literal("")),
  address: z.string().min(5, { message: "Địa chỉ phải có ít nhất 5 ký tự!" }).optional(),
});

type FormValues = z.infer<typeof formSchema>;

const EditUser = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "Vũ Anh Tuấn",
      email: "tuanvu@gmail.com",
      phone: "0866866668",
      address: "116 Kiến Hưng, Hà Đông, Hà Nội",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Dữ liệu đã chỉnh sửa:", data);
  };

  return (
    <SheetContent className="sm:max-w-xl overflow-y-auto">
      <SheetHeader>
        <SheetTitle className="text-2xl font-bold text-center mb-6">
          Chỉnh sửa thông tin người dùng
        </SheetTitle>
      </SheetHeader>

      <SheetDescription asChild>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Họ và tên */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Họ và tên</FormLabel>
                  <FormControl>
                    <Input placeholder="Ví dụ: Nguyễn Văn A" {...field} />
                  </FormControl>
                  <FormDescription>
                    Tên đầy đủ của người dùng
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="user@example.com" {...field} />
                  </FormControl>
                  <FormDescription>
                    Chỉ quản trị viên mới có thể xem email này
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Số điện thoại */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số điện thoại</FormLabel>
                  <FormControl>
                    <Input placeholder="Ví dụ: 0866866668" {...field} />
                  </FormControl>
                  <FormDescription>
                    Số điện thoại hợp lệ (10 số, bắt đầu bằng 0) - tùy chọn
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Địa chỉ */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Địa chỉ</FormLabel>
                  <FormControl>
                    <Input placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" {...field} />
                  </FormControl>
                  <FormDescription>
                    Địa chỉ nhận hàng hoặc liên lạc - tùy chọn
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Nút submit */}
            <Button
              type="submit"
              size="lg"
              className="w-full mt-8"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Đang lưu..." : "Lưu thay đổi"}
            </Button>
          </form>
        </Form>
      </SheetDescription>
    </SheetContent>
  );
};

export default EditUser;