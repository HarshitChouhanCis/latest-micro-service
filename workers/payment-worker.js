
// A Worker is a process that listens to a queue and executes jobs.

const { Worker } = require("bullmq");
const { connection, emailQueue } = require("../shared/queue");

const worker = new Worker(
  "payment-queue",
  async (job) => {
    console.log("Processing payment for:", job.data.product);

    await emailQueue.add("send-email", job.data);
  },
  {
    connection,
    limiter: {
      max: 5,
      duration: 1000
    }
  }
);

console.log("Payment Worker running...");

// Queue = place where jobs are stored
// Worker = program that processes the jobs