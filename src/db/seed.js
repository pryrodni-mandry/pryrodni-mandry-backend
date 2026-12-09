import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

import { connectToMongoDB } from './connectToMongoDB.js';
import { pinoLogger } from '../utils/pino.js';
import { Category } from '../models/category.js';
import { User } from '../models/user.js';
import { Story } from '../models/story.js';
import { Session } from '../models/session.js';

const { EJSON } = mongoose.mongo.BSON;

const readSeedFile = async (fileName) => {
  const fileUrl = new URL(`./seeds/${fileName}`, import.meta.url);
  const text = await readFile(fileUrl, 'utf-8');
  return EJSON.parse(text);
};

const hashPasswords = async (users) => {
  const defaultPassword = process.env.SEED_USER_PASSWORD;

  return Promise.all(
    users.map(async (user) => {
      const password = user.password ?? defaultPassword;

      if (!password) {
        throw new Error(
          `User ${user._id} has no password and SEED_USER_PASSWORD is not set`,
        );
      }

      return {
        ...user,
        email: user.email ?? `user-${user._id}@seed.local`,
        password: await bcrypt.hash(password, 10),
      };
    }),
  );
};

const seed = async () => {
  try {
    await connectToMongoDB();

    const [categories, users, stories] = await Promise.all([
      readSeedFile('categories.json'),
      readSeedFile('users.json'),
      readSeedFile('stories.json'),
    ]);

    await Promise.all([
      Session.deleteMany({}),
      Story.deleteMany({}),
      User.deleteMany({}),
      Category.deleteMany({}),
    ]);

    await Category.insertMany(categories);
    await User.insertMany(await hashPasswords(users));
    await Story.insertMany(stories);

    pinoLogger.info(
      {
        categories: categories.length,
        users: users.length,
        stories: stories.length,
      },
      'Seed completed',
    );
  } finally {
    await mongoose.disconnect();
  }
};

try {
  await seed();
} catch (error) {
  pinoLogger.error({ err: error }, `Seed failed: ${error.message}`);
  process.exitCode = 1;
}
