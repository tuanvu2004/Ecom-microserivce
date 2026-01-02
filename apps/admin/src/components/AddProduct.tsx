"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm, SubmitHandler, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription as UIFormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { productFormSchema, ProductFormValues } from "../../../../packages/types/src/product";
import { useAuth } from "@clerk/nextjs";
import { toast } from "react-toastify";

const FeatureFieldArray = ({ control }: { control: any }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "features" as never,
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-2 items-center">
          <FormField
            control={control}
            name={`features.${index}.key`}
            render={({ field: keyField }) => (
              <FormItem className="flex-1">
                <FormLabel className={index === 0 ? "block" : "sr-only"}>
                  Tên thuộc tính #{index + 1}
                </FormLabel>
                <FormControl>
                  <Input placeholder="Ví dụ: Công suất" {...keyField} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`features.${index}.value`}
            render={({ field: valueField }) => (
              <FormItem className="flex-1">
                <FormLabel className={index === 0 ? "block" : "sr-only"}>
                  Giá trị
                </FormLabel>
                <FormControl>
                  <Input placeholder="Ví dụ: 2000W" {...valueField} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            onClick={() => remove(index)}
            className="mt-5.5 shrink-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        className="w-full justify-center mt-4"
        onClick={() => append({ key: "", value: "" })}
      >
        <Plus className="h-4 w-4 mr-2" />
        {fields.length === 0 ? "Thêm thuộc tính đầu tiên" : "Thêm thuộc tính khác"}
      </Button>
    </div>
  );
};

const GalleryFieldArray = ({ control }: { control: any }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "images.gallery" as never,
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-2 items-center">
          <FormField
            control={control}
            name={`images.gallery.${index}`}
            render={({ field: galleryField }) => (
              <FormItem className="flex-1">
                <FormLabel className={index === 0 ? "block" : "sr-only"}>
                  Ảnh phụ #{index + 1}
                </FormLabel>
                <FormControl>
                  <Input placeholder="URL ảnh phụ" {...galleryField} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            onClick={() => remove(index)}
            className="mt-5.5 shrink-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        className="w-full justify-center mt-4"
        onClick={() => append("")}
      >
        <Plus className="h-4 w-4 mr-2" />
        {fields.length === 0 ? "Thêm ảnh phụ đầu tiên" : "Thêm ảnh phụ khác"}
      </Button>
    </div>
  );
};

const AddProduct = () => {
  const { getToken, isSignedIn } = useAuth();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: "",
      code: "",
      price: 0,                  
      compareAtPrice: null,     
      description: "",
      categorySlug: "",
      images: { main: "", gallery: [] },
      features: [],
    },
  });

  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    if (!isSignedIn) {
      toast.error("Bạn cần đăng nhập để thêm sản phẩm!");
      return;
    }

    try {
      const token = await getToken();

      const res = await fetch("http://localhost:8000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Thêm sản phẩm thất bại");
      }

      toast.success("Thêm sản phẩm thành công!");
      form.reset();
    } catch (err: any) {
      console.error(err);
      toast.error("Lỗi: " + err.message);
    }
  };

  return (
    <SheetContent
      className="overflow-y-auto w-full md:max-w-xl lg:max-w-2xl sm:p-6 md:p-8"
      side="right"
    >
      <SheetHeader className="items-center">
        <SheetTitle>Thêm Sản Phẩm</SheetTitle>
        <SheetDescription className="sr-only">
          Form để thêm một sản phẩm mới vào hệ thống
        </SheetDescription>
      </SheetHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-6">
          {/* Tên sản phẩm */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tên Sản Phẩm</FormLabel>
                <FormControl>
                  <Input placeholder="Tên sản phẩm" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Mã sản phẩm */}
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mã Sản Phẩm</FormLabel>
                <FormControl>
                  <Input placeholder="ATCB-001" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Giá bán và Giá ưu đãi */}
          <div className="flex space-x-4">
            {/* Giá Bán */}
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Giá Bán (VND)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="1000000"
                      {...field}
                      value={field.value ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        field.onChange(val === "" ? 0 : Number(val));
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Giá Ưu Đãi */}
            <FormField
              control={form.control}
              name="compareAtPrice"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Giá Ưu Đãi (VND)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="900000"
                      {...field}
                      value={field.value ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        field.onChange(val === "" ? null : Number(val));
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Category Slug */}
          <FormField
            control={form.control}
            name="categorySlug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category Slug</FormLabel>
                <FormControl>
                  <Input placeholder="electronics" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Mô tả */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mô Tả Sản Phẩm</FormLabel>
                <FormControl>
                  <textarea
                    placeholder="Nhập mô tả chi tiết sản phẩm..."
                    className="resize-none flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-32"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Ảnh chính */}
          <FormField
            control={form.control}
            name="images.main"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL Ảnh Chính</FormLabel>
                <FormControl>
                  <Input placeholder="https://anhchinh.jpg" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Ảnh phụ */}
          <div className="space-y-2">
            <FormLabel>Ảnh Phụ (Gallery)</FormLabel>
            <UIFormDescription>
              Nhập URL các ảnh phụ, có thể thêm nhiều ảnh
            </UIFormDescription>
            <GalleryFieldArray control={form.control} />
          </div>

          {/* Tính năng */}
          <div className="space-y-2">
            <FormLabel>Tính Năng Sản Phẩm</FormLabel>
            <UIFormDescription>
              Thêm tên thuộc tính và giá trị tương ứng
            </UIFormDescription>
            <FeatureFieldArray control={form.control} />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Thêm Sản Phẩm
          </Button>
        </form>
      </Form>
    </SheetContent>
  );
};

export default AddProduct;