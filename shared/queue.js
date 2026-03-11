
// A Queue is a list where jobs/tasks wait to be processed.

const { Queue } = require("bullmq");

const connection = {
  host: "127.0.0.1",
  port: 6379
};

const orderQueue = new Queue("order-queue", { connection });
const paymentQueue = new Queue("payment-queue", { connection });
const emailQueue = new Queue("email-queue", { connection });
const deadLetterQueue = new Queue("dead-letter-queue", { connection });

module.exports = {
  connection,
  orderQueue,
  paymentQueue,
  emailQueue,
  deadLetterQueue
};
