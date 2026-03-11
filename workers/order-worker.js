
// A Worker is a process that listens to a queue and executes jobs.

const { Worker } = require("bullmq");
const { connection, paymentQueue, deadLetterQueue } = require("../shared/queue");

const worker = new Worker(
  "order-queue",
  async (job) => {
    console.log("Order Worker processing:", job.data);

    if (Math.random() < 0.3) {
      throw new Error("Random order processing failure");
    }

    await paymentQueue.add("process-payment", job.data);
  },
  { connection }
);

worker.on("failed", async (job, err) => {
  console.log("Order job failed:", err.message);

  await deadLetterQueue.add("failed-order", {
    data: job.data,
    error: err.message
  });
});

console.log("Order Worker running...");
