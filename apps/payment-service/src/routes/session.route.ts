import { Hono } from "hono";
import stripe from "../utils/stripe";
import { shouldBeUser } from "../middleware/authMiddleware";

const sessionRoute = new Hono();

sessionRoute.post("/create-checkout-session", shouldBeUser, async (c) => {
  try {
    const auth = c.get("clerkAuth")(); 
    const clerkUserId = auth?.userId;

    if (!clerkUserId) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { shippingForm, items, discount, shippingFee } = await c.req.json();

    if (!items || items.length === 0) {
      return c.json({ error: "No items provided" }, 400);
    }

    const subtotal = items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0,
    );

    const finalAmount = subtotal - (discount || 0) + (shippingFee || 0);

    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      mode: "payment",
      client_reference_id: clerkUserId, 
      customer_email: shippingForm?.email,
      payment_method_types: ["card"],

      metadata: {
        customer_name: shippingForm?.name || "",
        customer_phone: shippingForm?.phone || "",
        customer_address: shippingForm?.address || "",
        userId: clerkUserId, 
        subtotal: subtotal.toString(),
        discount: (discount || 0).toString(),
        shippingFee: (shippingFee || 0).toString(),
        items: JSON.stringify(
          items.map((item: any) => ({
            product_id: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        ),
      },

      line_items: [
        {
          price_data: {
            currency: "vnd",
            product_data: {
              name: "Thanh toán đơn hàng",
            },
            unit_amount: finalAmount,
          },
          quantity: 1,
        },
      ],

      payment_intent_data: {
        metadata: {
          order_id: `ORDER_${Date.now()}`,
          userId: clerkUserId,
        },
      },

      return_url:
        "http://localhost:3002/return?session_id={CHECKOUT_SESSION_ID}",
    });

    return c.json({
      checkoutSessionClientSecret: session.client_secret,
    });
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return c.json({ error: error.message }, 500);
  }
});

sessionRoute.get("/:session_id", async (c) => {
  try {
    const { session_id } = c.req.param();
    const session = await stripe.checkout.sessions.retrieve(session_id);

    return c.json({
      status: session.status,
      paymentStatus: session.payment_status,
      metadata: session.metadata, 
      client_reference_id: session.client_reference_id,
    });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default sessionRoute;