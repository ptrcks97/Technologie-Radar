import express from 'express';
import {
  deleteTechnology,
  getTechnology,
  getTechnologyById,
  postTechnology, updateTechnology, updateTechnologyRing
} from '../controller/technology.controller.js';
import {errorHandler} from "../middlewares/error-handler.middleware.js";
import {requireAuthentication} from "../middlewares/auth.middleware.js";
import {requireRole} from "../middlewares/role.middleware.js";

const technologyRouter = express.Router();

technologyRouter.get('/', getTechnology);
technologyRouter.get('/error', errorHandler);
technologyRouter.get('/:id', getTechnologyById);

technologyRouter.delete('/:id', requireAuthentication, requireRole('CTO'), deleteTechnology);
technologyRouter.post('/', requireAuthentication, requireRole('CTO'), postTechnology);
technologyRouter.patch('/:id', requireAuthentication, requireRole( 'CTO'),updateTechnology);
technologyRouter.patch('/:id/ring', requireAuthentication, requireRole( 'CTO'),updateTechnologyRing);


export { technologyRouter };
