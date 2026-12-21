import { Joi, Segments } from 'celebrate';
import { paginationQuery } from './paginationSchema.js';

export const getStoriesSchema = {
  [Segments.QUERY]: Joi.object({
    ...paginationQuery,
    category: Joi.string().hex().length(24),
    sort: Joi.string().valid('popular'),
  }),
};
