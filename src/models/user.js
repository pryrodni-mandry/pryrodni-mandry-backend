import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 32,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    avatarUrl: {
      type: String,
      default: null,
    },
    articlesAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    savedArticles: {
      type: [Schema.Types.ObjectId],
      ref: 'Article',
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Перевизначаємо метод toJSON (видаляємо пароль з відповіді)
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const User = model('User', userSchema);
