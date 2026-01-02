import { consumer } from "./kafka";
import { createOrder } from "./order";

export const runKafkaSubcriptions = async () => {
  consumer.subscribe("payment.successful", async (message) => {
    console.log("Received message: payment.successful", message);

    try {
      const order = JSON.parse(message.value.toString());
      console.log("Received order from Kafka:", order);
      await createOrder(order);
      console.log("Order saved successfully");
    } catch (error) {
      console.error("Failed to create order:", error);
    }
  });
};
