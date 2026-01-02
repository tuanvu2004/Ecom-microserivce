"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { UserFormSchema, type UserFormValues } from "@repo/types";
import { useAuth, useUser } from "@clerk/nextjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

const AddUser = () => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();
  const { user, isLoaded } = useUser();

  const form = useForm<UserFormValues>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: UserFormValues) => {
      const token = await getToken();

      if (!token) {
        throw new Error("Không lấy được token đăng nhập");
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}/users`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Tạo người dùng thất bại");
      }

      return data;
    },
    onSuccess: () => {
      toast.success("Tạo người dùng thành công!");
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  if (!isLoaded) {
    return (
      <SheetContent>
        <div className="flex h-full items-center justify-center">
          Đang tải...
        </div>
      </SheetContent>
    );
  }

  const userRole = user?.publicMetadata?.role as string;

  if (userRole !== "admin") {
    return (
      <SheetContent>
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-red-600 font-bold text-lg">Truy cập bị từ chối</p>
          <p className="text-muted-foreground mt-2">
            Bạn cần có quyền <span className="font-semibold text-foreground">Quản trị viên (Admin)</span> để thực hiện hành động này.
          </p>
        </div>
      </SheetContent>
    );
  }

  return (
    <SheetContent className="sm:max-w-xl overflow-y-auto">
      <SheetHeader>
        <SheetTitle className="text-2xl font-bold text-center">
          Thêm người dùng mới
        </SheetTitle>
      </SheetHeader>

      <div className="mt-8">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((data) => mutation.mutate(data))}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Họ</FormLabel>
                    <FormControl>
                      <Input placeholder="Ví dụ: Nguyễn" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tên</FormLabel>
                    <FormControl>
                      <Input placeholder="Ví dụ: Văn A" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên đăng nhập</FormLabel>
                  <FormControl>
                    <Input placeholder="Ví dụ: nguyenvana" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="user@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mật khẩu</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Ít nhất 8 ký tự"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full mt-8"
              size="lg"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Đang tạo người dùng..." : "Tạo người dùng"}
            </Button>
          </form>
        </Form>
      </div>
    </SheetContent>
  );
};

export default AddUser;