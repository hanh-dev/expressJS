import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Product', ProductSchema);