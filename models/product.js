const { randomUUID } = require("crypto");

function createProduct({ name, price, stock, category }) {
  return {
    id: randomUUID(),
    name,
    price,
    stock,
    category,
  };
}

module.exports = createProduct;
