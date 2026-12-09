import { celebrate } from 'celebrate';
import { Router } from 'express';
import { loginUserSchema } from '../validations/authValidation.js';
import { loginUser } from '../controllers/authController.js';

const router = Router();

router.post('/api/auth/login', celebrate(loginUserSchema), loginUser);
// router.get('/', getAllStoriesController);

export default router;
