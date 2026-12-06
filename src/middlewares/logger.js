import pinoHttp from 'pino-http';
import { pinoLogger } from '../utils/pino.js';

export const logger = pinoHttp({ logger: pinoLogger });
