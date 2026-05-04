const { randomUUID } = require("crypto");

function createOrder({ userId, products, totalAmount }) {
  return {
    id: randomUUID(),
    userId,
    products,
    totalAmount,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}

module.exports = createOrder;
