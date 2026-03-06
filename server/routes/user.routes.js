import express from 'express';
import {
  getUser,
  getUserById,
  updateUser,
  deleteUser,
  postUser
} from '../controller/user.controller.js';
import {errorHandler} from "../middlewares/error-handler.middleware.js";
import {requireAuthentication} from "../middlewares/auth.middleware.js";
import {requireRole} from "../middlewares/role.middleware.js";

const userRouter = express.Router();

userRouter.get('/', requireAuthentication, requireRole( 'CTO'),getUser);
userRouter.get('/error', requireAuthentication, requireRole('CTO'), errorHandler);
userRouter.get('/:id', requireAuthentication, requireRole('CTO'), getUserById);
userRouter.post('/', requireAuthentication, requireRole('CTO'), postUser);
userRouter.put('/:id', requireAuthentication, requireRole('CTO'), updateUser);
userRouter.delete('/:id', requireAuthentication, requireRole('CTO'), deleteUser);



export { userRouter };
