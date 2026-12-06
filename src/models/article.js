import { Schema, model } from 'mongoose';

const articleSchema = new Schema(
  {
    img: { type: string },
    title: { type: string, required: true },
    article: { type: string, required: true },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    rate: { type: number, required: true },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: { type: string, required: true },
    //для сортування по кількості збережених статей у користувачів
    favoritesCount: { type: number, default: 0, index: -1 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Article = model('Article', articleSchema);
