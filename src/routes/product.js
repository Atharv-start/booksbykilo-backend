const express = require('express');
const router = express.Router();
const { Product } = require('../models');

// list with pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page || 1);
  const limit = 20;
  const offset = (page - 1) * limit;
  const products = await Product.findAll({ limit, offset });
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if(!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

module.exports = router;
