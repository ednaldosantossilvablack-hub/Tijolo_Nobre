import { Router } from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const categories = ['Bebidas sem álcool', 'Petiscos', 'Pratos', 'Sobremesas', 'Outros'];

function validateProduct(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const price = Number(body.price);
  const image = typeof body.image === 'string' ? body.image.trim() : '';

  if (!name || name.length > 100) return { error: 'Informe um nome de até 100 caracteres.' };
  if (description.length > 500) return { error: 'A descrição deve ter até 500 caracteres.' };
  if (!categories.includes(category)) return { error: 'Categoria inválida.' };
  if (!Number.isFinite(price) || price < 0 || price > 100000) return { error: 'Preço inválido.' };

  if (image) {
    const isStoredImage = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(image);
    if (isStoredImage) {
      const base64 = image.substring(image.indexOf(',') + 1);
      const estimatedBytes = Math.floor(base64.length * 3 / 4);
      if (estimatedBytes > 8 * 1024 * 1024) return { error: 'A imagem deve ter no máximo 8 MB.' };
    } else {
      try {
        const url = new URL(image);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
      } catch {
        return { error: 'Envie uma imagem PNG, JPG ou WEBP válida, ou informe uma URL HTTP/HTTPS.' };
      }
    }
  }

  return { value: { name, description, category, price, image, active: body.active !== false } };
}

router.get('/', async (_req, res, next) => {
  try { res.json(await Product.find({ active: true }).sort({ category: 1, name: 1 })); }
  catch (err) { next(err); }
});

router.get('/manage', requireAdmin, async (_req, res, next) => {
  try { res.json(await Product.find().sort({ active: -1, category: 1, name: 1 })); }
  catch (err) { next(err); }
});

router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const checked = validateProduct(req.body);
    if (checked.error) return res.status(400).json({ message: checked.error });
    res.status(201).json(await Product.create(checked.value));
  } catch (err) { next(err); }
});

router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Identificador inválido.' });
    const checked = validateProduct(req.body);
    if (checked.error) return res.status(400).json({ message: checked.error });
    const product = await Product.findByIdAndUpdate(req.params.id, checked.value, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });
    res.json(product);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Identificador inválido.' });
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });
    res.json({ message: 'Item removido.' });
  } catch (err) { next(err); }
});

export default router;
