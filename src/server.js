import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { pinoLogger } from './utils/pino.js';
import { logger } from './middlewares/logger.js';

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

app.listen(PORT, () => {
  pinoLogger.info(`Server is running on port ${PORT}`);
});
