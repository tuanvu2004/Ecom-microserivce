"use client"

import { useForm, SubmitHandler } from "react-hook-form"
import { ShippingFormInputs, shippingFormSchema } from "@repo/types"
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "./Input";
import React, { forwardRef, useImperativeHandle } from "react";

export interface ShippingFormRef {
    submitForm: () => void;
}

interface ShippingFormProps {
    onNextStep: (data: ShippingFormInputs) => void;
}

const ShippingForm = forwardRef<ShippingFormRef, ShippingFormProps>(({ onNextStep }, ref) => {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<ShippingFormInputs>({
        resolver: zodResolver(shippingFormSchema as any),
    });

    const onSubmit: SubmitHandler<ShippingFormInputs> = (data) => {
        onNextStep(data);
    };

    useImperativeHandle(ref, () => ({
        submitForm: () => {
            handleSubmit(onSubmit)();
        }
    }));

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 text-left p-2">
            {/* HỌ VÀ TÊN */}
            <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500 font-bold">Họ và Tên:</label>
                <Input {...register("name")} placeholder="Vũ Anh Tuấn" />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
            </div>

            {/* EMAIL (BẮT BUỘC PHẢI CÓ THEO SCHEMA) */}
            <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500 font-bold">Email:</label>
                <Input type="email" {...register("email")} placeholder="tuan@example.com" />
                {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            </div>

            {/* SỐ ĐIỆN THOẠI */}
            <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500 font-bold">Số điện thoại:</label>
                <Input type="tel" {...register("phone")} placeholder="0378901010" />
                {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
            </div>

            {/* ĐỊA CHỈ */}
            <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500 font-bold">Địa chỉ:</label>
                <Input {...register("address")} placeholder="116 Kiến Hưng, Hà Đông" />
                {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
            </div>
        </form>
    );
});

ShippingForm.displayName = "ShippingForm";

export default ShippingForm;