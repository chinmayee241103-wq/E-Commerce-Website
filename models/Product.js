import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  brand: { type: String, default: 'CartNest Picks' },
  category: { type: String, required: true },
  price: { type: Number, required: true, min: 1 },
  oldPrice: { type: Number, default: 0 },
  rating: { type: Number, default: 4.3 },
  image: { type: String, required: true },
  description: { type: String, default: 'A useful everyday pick, selected for quality and value.' },
  stock: { type: Number, default: 20 },
  tag: { type: String, default: 'Popular' }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
