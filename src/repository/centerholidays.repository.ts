import CenterHolidays from "../models/centerholidays";
import IdempotencyKey from "../models/idempotencykey";
import sequelize from "../models/sequelize";
import {  BadRequestError, NotFoundError } from "../utils/errors/app.error";
import {  createHolidayDTO } from "../dto/createHoliday.dto";
import generateUUID from "../utils/helpers/generateUUID";
import { Op } from "sequelize";


export async function createHoliday(createholidayData:createHolidayDTO) {
    if(!createholidayData){
        throw new NotFoundError("invalid data format")
    }
    const createHoliday = await CenterHolidays.create(createholidayData);

    return createHoliday
}

export async function createIdempotencyKey(holidayId:number,idemKey:string) {
    const idempotencyKey= await IdempotencyKey.create({idemKey:idemKey,holidayId:holidayId})
    return idempotencyKey
}

export async function createMultipleHolidays(startDate:Date,endDate:Date,baseData:Omit<createHolidayDTO,'thedate'>) {
    if(!startDate || !endDate){
        throw new NotFoundError("startDate and endDate are required")
    }
    const start = new Date(startDate)
    const end = new Date(endDate)
    const holidaydata:createHolidayDTO[]=[]
    if(end<=start){
        throw new BadRequestError("end date cannot be greater than the start date ")
    }
    const exisiting=await CenterHolidays.findAll({
        where:{
            thedate:{
                [Op.between]:[start,end]
            }
        }
    })
    const exisitingDates= new Set(exisiting.map(i=>i.thedate.toISOString().split('T')[0]))
    for(let i =new Date(start); i<=end;i.setDate(i.getDate()+1)){
        const dataString= i.toISOString().split('T')[0];
        if(!exisitingDates.has(dataString)){         
        const uuid = String(generateUUID());
        holidaydata.push({
        ...baseData,
        thedate:new Date(i),
        holiday:true,
        idemKey:uuid
        })}
    }

    
    const holidays=await CenterHolidays.bulkCreate(holidaydata,{
        returning:true
    })
    for(let i=0;i<holidays.length;i++){
        await createIdempotencyKey(holidays[i].id , holidays[i].idemKey);
    }
    return holidays
}
export async function getHoliday(id:number) {
    // if(!id){
    //     throw new NotFoundError("id is requeired to fetch a Holiday")
    // }
    const centerHoliday=await CenterHolidays.findByPk(id);
        return centerHoliday
    }

export async function getHolidaywithDate(thedate:Date) {
    const centerHoliday=await CenterHolidays.findAll({
        where:{
            thedate:thedate
        }
    })
    return centerHoliday
}



export async function updateHoliday(id:number,updateHolidayData:createHolidayDTO) {
    if(!id){
        throw new NotFoundError("id is requeired to fetch a Holiday")
    }
    try {
        const updated = await sequelize.transaction(async (tx) => {
            const holiday = await CenterHolidays.update(
                updateHolidayData,
                {
                    where: {
                        id: id
                    },
                    returning: true,
                    transaction: tx
                }
            );
            return holiday;
        });
        return updated;
    } catch (error) {
        throw error;
    }
}

export async function deleteHoliday(id:number) {
    if(!id){
        throw new NotFoundError("id is requeired to fetch a Holiday")
    }
    await CenterHolidays.destroy({
        where: { id }
    });
}
