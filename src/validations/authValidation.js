import { Joi, Segments } from 'celebrate';

export const registerUserSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(32).trim().required(),
    email: Joi.string().email().max(64).lowercase().trim().required(),
    password: Joi.string().min(8).max(128).required(),
  }),
};
