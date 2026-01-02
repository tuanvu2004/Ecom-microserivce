"use client";

import { loadStripe } from "@stripe/stripe-js";
import { EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { useAuth } from "@clerk/nextjs";
import { useEffect, useState, useCallback } from "react";
import { ShippingFormInputs } from "@repo/types";
import CheckoutForm from "./CheckoutForm";
import { CartItemType } from "@/src/stores/cartStore";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_..."
);

interface StripePaymentFormProps {
  shippingForm: ShippingFormInputs;
  cart: CartItemType[];
  discount: number;
  shippingFee: number;
}

const StripePaymentForm = ({
  shippingForm,
  cart,
  discount,
  shippingFee,
}: StripePaymentFormProps) => {
  const { getToken } = useAuth();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      const t = await getToken();
      setToken(t);
    };
    fetchToken();
  }, [getToken]);

  const fetchClientSecret = useCallback(async () => {
    if (!token) return "";

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL}/sessions/create-checkout-session`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            shippingForm,
            items: cart.map((item) => ({
              productId: item.id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
            })),
            discount,
            shippingFee,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Không thể khởi tạo thanh toán");
      }

      return data.checkoutSessionClientSecret;
    } catch (err) {
      console.error("Lỗi khởi tạo Stripe Session:", err);
      throw err;
    }
  }, [token, shippingForm, cart, discount, shippingFee]);

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        <p className="text-gray-600 font-medium">Đang chuẩn bị cổng thanh toán...</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={{ fetchClientSecret }}
      >
        <div className="mt-4 border-t pt-6 bg-white rounded-xl shadow-sm overflow-hidden">
          <CheckoutForm />
        </div>
      </EmbeddedCheckoutProvider>
    </div>
  );
};

export default StripePaymentForm;