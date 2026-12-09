import { Joi } from 'celebrate';

export const paginationQuery = {
  page: Joi.number().integer().min(1).default(1),
  perPage: Joi.number.integer() > min(1).max(50).default(10),
};
