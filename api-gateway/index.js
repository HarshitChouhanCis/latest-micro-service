
const express = require("express");
const cors = require("cors");
const { orderQueue } = require("../shared/queue");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/create-order", async (req, res) => {
  const { product, price } = req.body;

  if (!product) {
    return res.status(400).json({ error: "product is required" });
  }

  const job = await orderQueue.add(
    "create-order",
    { product, price },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 2000
      },
      removeOnComplete: true,
      removeOnFail: false
    }
  );

  res.json({
    message: "Order job added",
    jobId: job.id
  });
});

app.get("/", (req, res) => {
  res.json({ message: "API Gateway running 🚀" });
});

app.listen(4000, () => {
  console.log("API Gateway running on port 4000");
});
