import { Story } from '../models/story.js';
import { Category } from '../models/category.js';
import { User } from '..//models/user.js';
import {
  buildPaginationData,
  getPaginationParams,
} from '../utils/pagination.js';
import { model } from 'mongoose';

export const getAllStories = async ({ page, perPage, category, sort }) => {
  const { skip, limit } = getPaginationParams({ page, perPage });

  const filter = {};
  if (category) {
    filter.category = category;
  }

  const sortOptions =
    sort === 'popular'
      ? { favoritesCount: -1, _id: -1 }
      : { date: -1, _id: -1 };

  const [totalItems, items] = await Promise.all([
    Story.countDocuments(filter),
    Story.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .populate({ path: 'category', select: 'category', model: Category })
      .populate({
        path: 'ownerId',
        select: 'name avatarUrl articlesAmount',
        model: User,
      }),
  ]);

  return {
    items,
    ...buildPaginationData({ page, perPage, totalItems }),
  };
};
