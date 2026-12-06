import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { pinoLogger } from './utils/pino.js';
import { logger } from './middlewares/logger.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { errors } from 'celebrate';
import { API_PREFIX } from './constants/api.js';
import authRouter from './routes/authRouters.js';
import categoriesRouter from './routes/categoriesRouters.js';
import storiesRouter from './routes/storiesRouters.js';
import userRouter from './routes/usersRouters.js';
import { connectToMongoDB } from './db/connectToMongoDB.js';

const app = express();
const PORT = process.env.PORT ?? 3030;

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:3000',
].filter(Boolean);

app.use(helmet());
app.use(logger);
app.use(express.json());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use(cookieParser());

app.use(`${API_PREFIX}/auth`, authRouter);
app.use(`${API_PREFIX}/categories`, categoriesRouter);
app.use(`${API_PREFIX}/stories`, storiesRouter);
app.use(`${API_PREFIX}/users`, userRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

try {
  await connectToMongoDB();
  app.listen(PORT, () => {
    pinoLogger.info(`Server is running on port ${PORT}`);
  });
} catch {
  process.exit(1);
}
