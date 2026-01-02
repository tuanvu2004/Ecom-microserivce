import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { clerkMiddleware} from "@hono/clerk-auth";
import sessionRoute from "./routes/session.route.js";
import {cors } from "hono/cors"
import webhookRoute from "./routes/webhooks.route.js";
import { consumer, producer } from "./utils/kafka.js";
import { runKafkaSubcriptions } from "./utils/subscriptions.js";

const app = new Hono();
app.use("*", clerkMiddleware());
app.use("*", cors({ origin: ["http://localhost:3002"] }));

app.get("/health", (c) => {
  return c.json({
    status: "ok",
    uptime: process.uptime(),
    timeStamp: Date.now(),
  });
});

app.route("/sessions", sessionRoute)
app.route("/webhooks", webhookRoute)
// app.post("/create-stripe-product", async (c) => {
//   const res = await stripe.products.create({
//     id: "123",
//     name: "test",
//     default_price_data: {
//       currency: "vnd",
//       unit_amount: 10 * 100,
//     },
//   });
//   return c.json(res);
// });
// app.get("/stripe-product-price", async (c) => {
//   const res = await stripe.prices.list({
//     product: "123",
//   });
//   return c.json(res);
// });
app.get("/test", (c) => {
  const auth = c.get("clerkAuth")(); 
  return c.json({ 
    message: "Payment service is authenticated!", 
    userId: auth?.userId 
  });
});

const start = async () => {
  try {
    console.log("Connecting to Kafka...");
    await Promise.all([
       producer.connect().catch(e => console.error("Producer connect failed", e)),
       consumer.connect().catch(e => console.error("Consumer connect failed", e))
    ]);
    
    await runKafkaSubcriptions().catch(e => console.error("Kafka Subscriptions failed", e));

    serve(
      {
        fetch: app.fetch,
        port: 8002,
      },
      (info) => {
        console.log(` Payment service is running on port ${info.port}`);
      }
    );
  } catch (error) {
    console.error(" Failed to start service:", error);
    process.exit(1);
  }
};
start();
