import express from 'express';
import {  validateRequestBody } from '../../validators';
import { createHolidayHandler, createMultipleHolidayHandler, deleteHolidayHandler, getHolidayHandler, getHolidaywithDateHandler, updateHolidayHandler } from '../../controllers/centerHolidays';
import { bulkCreateHolidaySchema, holidaySchema } from '../../validators/centerHoliday.validators';

const holidayRouter = express.Router();

holidayRouter.get('/date',getHolidaywithDateHandler)
holidayRouter.get('/:id',getHolidayHandler);
holidayRouter.post('/',validateRequestBody(holidaySchema),createHolidayHandler);
holidayRouter.patch('/:id',validateRequestBody(holidaySchema),updateHolidayHandler);
holidayRouter.delete('/:id',deleteHolidayHandler);
holidayRouter.post('/bulkcreate/',validateRequestBody(bulkCreateHolidaySchema),createMultipleHolidayHandler);
export default holidayRouter;
