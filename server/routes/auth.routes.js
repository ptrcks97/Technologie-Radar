import express from 'express';
import jwt from 'jsonwebtoken';
import {requireAuthentication} from "../middlewares/auth.middleware.js";
import {login, me} from "../controller/auth.controller.js";

export function createAuthRouter(){
  const router = express.Router();
  router.post('/login', login);
  router.get('/me', requireAuthentication, me);

  return router;
}







