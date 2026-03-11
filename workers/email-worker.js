
// A Worker is a process that listens to a queue and executes jobs.

const { Worker } = require("bullmq");
const { connection } = require("../shared/queue");

const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log("Sending email confirmation for:", job.data.product);
  },
  { connection }
);

console.log("Email Worker running...");
