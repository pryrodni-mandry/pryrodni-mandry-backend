import { celebrate } from 'celebrate';
import { Router } from 'express';
import { getStoriesSchema } from '../validations/storiesValidation.js';
import { getStories } from '../controllers/storiesController.js';

const router = Router();

router.get('/', celebrate(getStoriesSchema), getStories);

export default router;
