import { Schema, model } from 'mongoose';

const storySchema = new Schema(
  {
    img: { type: String },
    title: { type: String, required: true, trim: true },
    article: { type: String, required: true },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    rate: { type: Number, required: true },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: {
      type: String,
      default: () => new Date().toISOString().slice(0, 10),
    },
    //для сортування по кількості збережених статей у користувачів
    favoritesCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

storySchema.index({ favoritesCount: -1 });

export const Story = model('Story', storySchema);
