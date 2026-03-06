import 'dotenv/config';
import express from 'express';
import { technologyRouter } from './routes/technology.routes.js';
import { errorHandler } from './middlewares/error-handler.middleware.js';
import { logger } from './middlewares/logger.middleware.js';
import {userRouter} from "./routes/user.routes.js";
import {createAuthRouter} from "./routes/auth.routes.js";

const server = express();

// Middleware
server.use(express.json())
server.use(logger);

// Routers
server.use('/api/auth', createAuthRouter());
server.use('/api/technology', technologyRouter);
server.use('/api/users', userRouter);

// Error Handler Middleware
server.use(errorHandler);

if(process.env.NODE_ENV !== 'test') {
  server.listen(process.env.SERVERPORT ?? 3000);
}
