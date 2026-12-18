import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, name: String, image: String, price: Number, quantity: Number }],
  total: { type: Number, required: true },
  address: { name: String, phone: String, line: String, city: String, pincode: String },
  paymentId: String,
  paymentStatus: { type: String, default: 'paid' },
  orderStatus: { type: String, default: 'Confirmed' }
}, { timestamps: true });
export default mongoose.model('Order', orderSchema);
