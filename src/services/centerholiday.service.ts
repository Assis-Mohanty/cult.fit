import { createHolidayDTO } from "../dto/createHoliday.dto";
import CenterHolidays from "../models/centerholidays";
import IdempotencyKey from "../models/idempotencykey";
import sequelize from "../models/sequelize";

import { createHoliday , createMultipleHolidays, deleteHoliday, getHoliday, getHolidaywithDate, updateHoliday } from "../repository/centerholidays.repository";
import generateUUID from "../utils/helpers/generateUUID";

export async function createHolidayService(createholidayData:createHolidayDTO) {

    const holiday=await createHoliday(createholidayData);
    return holiday
}

export async function createMultipleHolidayService(startDate:Date,endDate:Date,baseData:Omit<createHolidayDTO,'thedata'>) {
    const holidays = await createMultipleHolidays(startDate,endDate,baseData)
    return holidays
    
}

export async function createIdempotencyKeyService(createholidayData: createHolidayDTO) {
  const transaction = await sequelize.transaction();

  try {
    const holiday = await CenterHolidays.create({
      stateId: createholidayData.stateId,
      cityId: createholidayData.cityId,
      holiday: createholidayData.holiday,
      thedate: createholidayData.thedate,
    }, { transaction });

    const uuid = String(generateUUID());
    console.log(uuid,"qwedsad")

    await IdempotencyKey.create({ holidayId: holiday.id, idemKey: uuid }, { transaction });

    await holiday.update({ idemKey: uuid }, { transaction });

    await transaction.commit();

    return { idemKey: uuid, holidayId: holiday.id };

  } catch (err) {
    await transaction.rollback();
    throw err;
  }
}
export async function getHolidayService(id:number) {
    const holiday = await getHoliday(id);
    return holiday
}
export async function getHolidaywithDateService(thedate:Date){
    const holiday=await getHolidaywithDate(thedate)
    return holiday
}

export async function  updateHolidayService(id:number ,updateHolidayData:createHolidayDTO) {
    const holiday = await updateHoliday(id, updateHolidayData);
    return holiday;
}

export async function deleteHolidayService(id:number) {
    return await deleteHoliday(id);
}