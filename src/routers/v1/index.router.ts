import express from 'express';
import pingRouter from './ping.router';
import centerRouter from './center.router';
import holidayRouter from './centerHoliday.router';

const v1Router = express.Router();



v1Router.use('/ping',  pingRouter);
v1Router.use('/center',  centerRouter);
v1Router.use('/centerholiday',holidayRouter)

export default v1Router;