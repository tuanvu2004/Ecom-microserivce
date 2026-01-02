"use client";

import React, { useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Trash2 } from "lucide-react";

import useCartStore, { CartItemType } from "@/src/stores/cartStore";
import PrimaryButtonLink from "@/src/components/PrimaryButtonLink";
import ShippingForm, { ShippingFormRef } from "@/src/components/ShippingForm";
import StripePaymentForm from "@/src/components/StripePaymentForm";
import QuantitySelector from "@/src/components/QuantitySelector";
import { formatCurrency } from "@/src/lib/utils";
import type { ShippingFormInputs } from "@repo/types";

// --------------------------- CONSTANTS ---------------------------- //

const steps = [
  { id: 1, title: "Giỏ hàng của bạn" },
  { id: 2, title: "Địa chỉ giao hàng" },
  { id: 3, title: "Thanh toán" },
];

// --------------------------- COST DISPLAY ---------------------------- //

const Row = ({ label, value, bold = false, valueClass = "" }: any) => (
  <div className="flex justify-between text-sm">
    <p className={`${bold ? "font-bold text-black" : "text-gray-500"}`}>
      {label}
    </p>
    <p className={`font-medium ${valueClass} ${bold ? "font-bold" : ""}`}>
      {value}
    </p>
  </div>
);

const OrderCostDisplay = ({ subtotal, discount, shipping, total }: any) => (
  <>
    <h2 className="font-semibold pb-6 text-center">Chi phí đơn hàng</h2>
    <div className="flex flex-col gap-4">
      <Row label="Tổng tiền hàng" value={formatCurrency(subtotal)} />
      <Row
        label="Giảm giá (10%)"
        value={`- ${formatCurrency(discount)}`}
        valueClass="text-red-600"
      />
      <Row label="Phí vận chuyển" value={formatCurrency(shipping)} />
      <div className="border-t pt-4 mt-4" />
      <Row label="Tổng cộng" value={formatCurrency(total)} bold />
    </div>
  </>
);

// ------------------------------ MAIN PAGE -------------------------------- //

const CartPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeStep = Number(searchParams.get("step") || 1);

  const shippingFormRef = useRef<ShippingFormRef>(null);

  const { cart, removeFromCart, updateQuantity } = useCartStore();
  const [shippingForm, setShippingForm] = useState<ShippingFormInputs>();

  // Cost calculation
  const subtotal = cart.reduce(
    (sum: number, item: CartItemType) => sum + item.price * item.quantity,
    0
  );
  const discount = Math.floor(subtotal * 0.1);
  const shipping = subtotal > 0 ? 30000 : 0;
  const total = subtotal - discount + shipping;

  const handleContinue = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Giỏ hàng đang trống!");
      return;
    }

    if (activeStep === 2) {
      shippingFormRef.current?.submitForm();
      return;
    }

    if (activeStep < steps.length) {
      router.push(`?step=${activeStep + 1}`);
    }
  };

  const handleShippingSuccess = (data: ShippingFormInputs) => {
    setShippingForm(data);
    router.push("?step=3");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 mt-12 mb-12 flex flex-col gap-8">
      <StepHeader activeStep={activeStep} />

      <div
        className={`flex gap-16 ${activeStep === 3
          ? "flex-col items-center"
          : "flex-col lg:flex-row"
          }`}
      >
        {/* LEFT */}
        <div
          className={`p-8 bg-white rounded-2xl border shadow-sm flex flex-col gap-8 ${activeStep === 3
            ? "w-full max-w-3xl"
            : "w-full lg:w-7/12"
            }`}
        >
          {/* STEP 1 */}
          {activeStep === 1 &&
            (cart.length ? (
              cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  removeFromCart={removeFromCart}
                  updateQuantity={updateQuantity}
                />
              ))
            ) : (
              <p className="text-center text-gray-500 py-10">
                Giỏ hàng đang trống
              </p>
            ))}

          {/* STEP 2 */}
          {activeStep === 2 && (
            <ShippingForm
              ref={shippingFormRef}
              onNextStep={handleShippingSuccess}
            />
          )}

          {/* STEP 3 */}
          {activeStep === 3 && shippingForm && (
            <StripePaymentForm
              shippingForm={shippingForm}
              cart={cart}
              discount={discount}      
              shippingFee={shipping}
            />
          )}

        </div>

        {/* RIGHT – chỉ hiển thị ở STEP 1 & 2 */}
        {activeStep < 3 && (
          <div className="w-full lg:w-5/12 p-8 bg-white rounded-2xl border shadow-sm sticky top-8 flex flex-col gap-8">
            <OrderCostDisplay
              subtotal={subtotal}
              discount={discount}
              shipping={shipping}
              total={total}
            />

            <PrimaryButtonLink
              href="#"
              onClick={handleContinue}
              text="tiếp tục"
              icon={<ArrowRight size={20} />}
              className={`w-full py-4 ${cart.length === 0
                ? "pointer-events-none opacity-50"
                : ""
                }`}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// --------------------------- SUB COMPONENTS ---------------------------- //

const StepHeader = ({ activeStep }: { activeStep: number }) => (
  <div className="flex justify-center gap-12">
    {steps.map((step) => (
      <div
        key={step.id}
        className={`flex items-center gap-3 pb-4 border-b-2 ${activeStep === step.id
          ? "border-gray-800"
          : "border-transparent opacity-40"
          }`}
      >
        <div className="w-7 h-7 rounded-full bg-gray-800 text-white text-xs flex items-center justify-center">
          {step.id}
        </div>
        <p className="text-sm font-bold uppercase">{step.title}</p>
      </div>
    ))}
  </div>
);

const CartItem = ({ item, removeFromCart, updateQuantity }: any) => {
  const mainImage = item.images?.main || "/placeholder.png";

  return (
    <div className="flex justify-between gap-4 border-b pb-6">
      <div className="flex gap-4 flex-1">
        <div className="relative w-20 h-20 bg-gray-50 rounded-xl border">
          <Image
            src={mainImage}
            alt={item.name}
            fill
            className="object-contain p-2"
          />
        </div>

        <div className="flex flex-col gap-1 flex-1">
          <p className="font-bold text-sm">{item.name}</p>
          <QuantitySelector
            quantity={item.quantity}
            setQuantity={(q) => updateQuantity(item.id, q)}
          />
          <p className="text-sm font-bold text-red-600">
            {formatCurrency(item.price * item.quantity)}
          </p>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item)}
        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};

export default CartPage;
