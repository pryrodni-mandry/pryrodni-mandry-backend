import { Schema, model } from 'mongoose';

const categorySchema = new Schema({
  category: { type: String, required: true, unique: true },
});

export const Category = model('Category', categorySchema);
