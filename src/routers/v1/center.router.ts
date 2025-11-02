import express from 'express';
import {  validateRequestBody } from '../../validators';
import { centerShema } from '../../validators/center.validator';
import { createCenterHandler, deleteCenterHandler, getCenterHandler, updateCenterHandler } from '../../controllers/center.controller';

const centerRouter = express.Router();

centerRouter.get('/:id', getCenterHandler); 
centerRouter.post('/', validateRequestBody(centerShema),createCenterHandler);
centerRouter.patch('/:id', validateRequestBody(centerShema),updateCenterHandler);
centerRouter.delete('/:id', deleteCenterHandler);
export default centerRouter;