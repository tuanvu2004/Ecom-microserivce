import Fastify from "fastify";
import { clerkPlugin, getAuth } from "@clerk/fastify";
import { shouldBeUser } from "./middleware/authMiddleware.js";
import { connect } from "http2";
import { connectOrderDB } from "@repo/order-db";
import { orderRoute } from "./routes/order.js";
import { error } from "console";
import { consumer, producer } from "./utils/kafka.js";
import { runKafkaSubcriptions } from "./utils/subscriptions.js";

const fastify = Fastify({
  logger: true,
});

fastify.register(clerkPlugin);

fastify.get("/health", async (request, reply) => {
  return reply.status(200).send({
    status: "ok",
    uptime: process.uptime(),
    timeStamp: Date.now(),
  });
});

fastify.get("/test", { preHandler: shouldBeUser }, async (request, reply) => {
  return reply.send({
    message: "Order service is authenticated!",
    userId: request.userId,
  });
});

fastify.register(orderRoute);

const start = async () => {
  try {
    await Promise.all([
      connectOrderDB(),
      producer.connect(),
      consumer.connect(),
    ]);
    await runKafkaSubcriptions();
    await fastify.listen({ port: 8001, host: "0.0.0.0" });
    console.log("Order service is running on port 8001");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

start();
