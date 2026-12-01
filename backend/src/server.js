import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';

for (const key of ['MONGODB_URI', 'JWT_SECRET']) {
  if (!process.env[key]) { console.error(`Variável obrigatória ausente: ${key}`); process.exit(1); }
}
if (process.env.JWT_SECRET.length < 32) { console.error('JWT_SECRET deve ter pelo menos 32 caracteres.'); process.exit(1); }

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map(v => v.trim()).filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    const isKnownVercelDeployment = typeof origin === 'string'
      && (
        origin === 'https://tijolonobre.vercel.app'
        || /^https:\/\/tijolonobre-frontend-[a-z0-9-]+-eddie-122c\.vercel\.app$/.test(origin)
      );
    if (!origin || allowedOrigins.includes(origin) || isKnownVercelDeployment) {
      return callback(null, true);
    }
    return callback(new Error('Origem não autorizada pelo CORS.'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '12mb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'Tijolo Nobre API' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: 'Dados inválidos.' });
  if (err.message === 'Origem não autorizada pelo CORS.') return res.status(403).json({ message: err.message });
  res.status(err.status || 500).json({ message: err.status ? err.message : 'Erro interno do servidor.' });
});

async function initializeDatabase() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;

  if (email && password) {
    const existingAdmin = await User.findOne({ email });
    if (!existingAdmin) {
      await User.create({ email, password: await bcrypt.hash(password, 12), role: 'admin' });
      console.log('Administrador inicial criado com sucesso.');
    } else {
      console.log('Administrador inicial já existe; senha preservada.');
    }
  } else {
    console.warn('ADMIN_EMAIL/ADMIN_PASSWORD não configurados; criação automática do administrador ignorada.');
  }

  if (await Product.countDocuments() === 0) {
    await Product.insertMany([
      { name: 'Limonada da Casa', description: 'Limão fresco, água gelada e um toque de hortelã.', price: 12, category: 'Bebidas sem álcool' },
      { name: 'Soda de Frutas Vermelhas', description: 'Soda artesanal com frutas vermelhas.', price: 16, category: 'Bebidas sem álcool' },
      { name: 'Suco Natural', description: 'Consulte os sabores disponíveis.', price: 10, category: 'Bebidas sem álcool' },
      { name: 'Porção da Casa', description: 'Porção para compartilhar.', price: 28, category: 'Petiscos' },
      { name: 'Sanduíche Artesanal', description: 'Pão tostado e recheio preparado na casa.', price: 24, category: 'Pratos' }
    ]);
    console.log('Cardápio demonstrativo criado com sucesso.');
  }
}

const port = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGODB_URI);
  await initializeDatabase();
  app.listen(port, () => console.log(`API disponível na porta ${port}`));
} catch (err) {
  console.error('Falha ao iniciar a API ou preparar o banco de dados:', err.message);
  process.exit(1);
}
