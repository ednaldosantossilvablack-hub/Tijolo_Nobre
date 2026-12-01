import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
await mongoose.connect(process.env.MONGODB_URI);
const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
const password = process.env.ADMIN_PASSWORD;
if (!email || !password || password === 'troque-esta-senha') { console.error('Defina ADMIN_EMAIL e uma ADMIN_PASSWORD segura no .env.'); process.exit(1); }
const exists = await User.findOne({ email });
if (!exists) { await User.create({ email, password: await bcrypt.hash(password, 12), role: 'admin' }); console.log('Administrador inicial criado.'); }
else console.log('Administrador já existe.');
if (await Product.countDocuments() === 0) {
  await Product.insertMany([
    { name: 'Limonada da Casa', description: 'Limão fresco, água gelada e um toque de hortelã.', price: 12, category: 'Bebidas sem álcool' },
    { name: 'Soda de Frutas Vermelhas', description: 'Soda artesanal com frutas vermelhas.', price: 16, category: 'Bebidas sem álcool' },
    { name: 'Suco Natural', description: 'Consulte os sabores disponíveis.', price: 10, category: 'Bebidas sem álcool' },
    { name: 'Porção da Casa', description: 'Porção para compartilhar.', price: 28, category: 'Petiscos' },
    { name: 'Sanduíche Artesanal', description: 'Pão tostado e recheio preparado na casa.', price: 24, category: 'Pratos' }
  ]);
  console.log('Cardápio demonstrativo criado.');
}
await mongoose.disconnect();