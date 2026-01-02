import { Hono } from "hono";
import Stripe from "stripe";
import stripe from "../utils/stripe";
import { producer } from "../utils/kafka";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string;
const webhookRoute = new Hono();

webhookRoute.post("/stripe", async (c) => {
  const body = await c.req.text();
  const sig = c.req.header("stripe-signature");

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig!, webhookSecret);
  } catch (error) {
    console.log("Webhook verification failed!");
    return c.json({ error: "Webhook verification failed!" }, 400);
  }

  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object as Stripe.Checkout.Session;

      const lineItems = await stripe.checkout.sessions.listLineItems(
        session.id,
      );

      const items = JSON.parse(session.metadata?.items || "[]");

      await producer.send("payment.successful", {
        value: JSON.stringify({
          userId: session.client_reference_id || "unknown_user",
          email: session.customer_details?.email || "unknown_email",
          amount: session.amount_total || 0,
          status: session.payment_status === "paid" ? "success" : "failed",
          products: items.map((item: any) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
        }),
      });

      console.log("Webhook received", session);

      break;

    default:
      break;
  }
  return c.json({ received: true });
});

export default webhookRoute;
