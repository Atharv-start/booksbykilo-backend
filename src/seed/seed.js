require('dotenv').config();
const { sequelize, Product, User } = require('../models');
const bcrypt = require('bcrypt');

async function seed() {
  await sequelize.sync({ force: true });
  const pass = await bcrypt.hash('password', 10);
  await User.create({ name: 'Admin', email: 'admin@example.com', passwordHash: pass, role: 'admin' });
  await User.create({ name: 'User', email: 'user@example.com', passwordHash: pass, role: 'user' });

  await Product.bulkCreate([
    { title: 'Assorted Secondhand Books', author: 'Various', description: 'Mixed lot sold by weight.', pricePerKg: 1200.00, stockKg: 500 },
    { title: 'Novels Bulk Pack', author: 'Various', description: 'Novels and fiction', pricePerKg: 900.00, stockKg: 200 }
  ]);
  console.log('Seed complete');
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
