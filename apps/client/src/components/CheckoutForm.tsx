"use client";

import { EmbeddedCheckout } from "@stripe/react-stripe-js";

const CheckoutForm = () => {
  
  return (
    <div id="checkout" className="w-full min-h-100">
      <EmbeddedCheckout />
    </div>
  );
};

export default CheckoutForm;