
# BullMQ Microservices Demo

Features:
- Node.js + Express API Gateway
- BullMQ queues
- Redis
- Microservice workers
- Job Retries
- Dead Letter Queue
- Rate Limiting

## Run

Start Redis:

redis-server

Install dependencies:

npm install

Run services:

node api-gateway/index.js
node workers/order-worker.js
node workers/payment-worker.js
node workers/email-worker.js

Test:

POST http://localhost:4000/create-order

Body:

{
  "product": "Laptop",
  "price": 1200
}
# latest-micro-service
