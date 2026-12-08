import { Schema, model } from 'mongoose';

const favoriteSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    storyId: {
      type: Schema.Types.ObjectId,
      ref: 'Story',
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

favoriteSchema.index({ userId: 1, storyId: 1 }, { unique: true });

export const Favorite = model('Favorite', favoriteSchema);
