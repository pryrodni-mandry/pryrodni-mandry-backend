import { getAllStories } from '../services/stories.js';

export const getStories = async (req, res) => {
  const { page, perPage, category, sort } = req.query;

  const data = await getAllStories({ page, perPage, category, sort });

  res.status(200).json(data);
};
