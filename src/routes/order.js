const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth');
const { Order, OrderItem, Product } = require('../models');

router.post('/', authenticate, async (req, res) => {
  const { items, shippingAddress } = req.body; // items: [{ productId, kg }]
  let total = 0;
  const itemsFull = [];
  for(const it of items) {
    const product = await Product.findByPk(it.productId);
    if(!product) return res.status(400).json({ error: 'Product not found' });
    const subtotal = parseFloat(product.pricePerKg) * parseFloat(it.kg);
    total += subtotal;
    itemsFull.push({
      productId: product.id,
      quantityKg: it.kg,
      pricePerKgAtPurchase: product.pricePerKg,
      subtotal
    });
  }
  const order = await Order.create({ totalAmount: total, shippingAddress, UserId: req.user.id });
  for(const i of itemsFull) await OrderItem.create({ ...i, OrderId: order.id });
  res.json({ orderId: order.id, total });
});

module.exports = router;
