import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';

for (const key of ['MONGODB_URI', 'JWT_SECRET']) {
  if (!process.env[key]) { console.error(`Variável obrigatória ausente: ${key}`); process.exit(1); }
}
if (process.env.JWT_SECRET.length < 32) { console.error('JWT_SECRET deve ter pelo menos 32 caracteres.'); process.exit(1); }
const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map(v => v.trim()).filter(Boolean);
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origem não autorizada pelo CORS.'));
} }));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'Tijolo Nobre API' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: 'Dados inválidos.' });
  if (err.message === 'Origem não autorizada pelo CORS.') return res.status(403).json({ message: err.message });
  res.status(err.status || 500).json({ message: err.status ? err.message : 'Erro interno do servidor.' });
});
const port = process.env.PORT || 5000;
try { await mongoose.connect(process.env.MONGODB_URI); app.listen(port, () => console.log(`API disponível na porta ${port}`)); }
catch (err) { console.error('Falha ao conectar ao MongoDB:', err.message); process.exit(1); }
