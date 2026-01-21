const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin } = require('../middlewares/auth');
const { Product } = require('../models');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/product', authenticate, requireAdmin, upload.single('image'), async (req, res) => {
  const { title, author, description, pricePerKg, stockKg } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
  const product = await Product.create({ title, author, description, pricePerKg, stockKg, imageUrl });
  res.json(product);
});

module.exports = router;
