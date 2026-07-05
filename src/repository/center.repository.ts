import { createCenterDTO } from "../dto/createCenter.dto";
import Centre from "../models/centre";
import { InternalServerError, NotFoundError } from "../utils/errors/app.error";
import { getHolidaywithDate } from "./centerholidays.repository";

export async function createCenterRepository(centerData: createCenterDTO) {
    const createCenter=await Centre.create(centerData);
    return createCenter
}

export async function getCenterRepository(id:number) {
    try {
        const createCenter=await Centre.findByPk(id);
        return createCenter
    } catch (error) {
        console.log(error)
        throw new InternalServerError("error in repository layer")
    }
}
export async function createCenterHoliday(thedate:Date,centerData: createCenterDTO) {
    const centerHoliday= await getHolidaywithDate(thedate)
    const updatedCenterData:createCenterDTO={
        centerName:centerData.centerName,
        cityId:centerData.cityId,
        stateId:centerData.stateId,
        address:centerData.address,
        operationHours:-1,
    }
    const center=await Centre.findOne({
        where:{
            address:centerData.address
        }
    })
    if(!center){
        throw new NotFoundError("Cannot get a center")
    }
    if(centerHoliday){
        await Centre.update(updatedCenterData,{
            where:{
                id:center?.id
            }
        })
    }
}

export async function updateCenterRepository(centerData:createCenterDTO, id:number) {
    const center=await Centre.findByPk(id);
    if(!center){
        throw new NotFoundError(`No center with ${id} exists`);
    }
    const updatedCenter=await center?.update(centerData);
    return updatedCenter
}

export async function deleteCenterRepository(id:number) {
    await Centre.destroy({where:{
        id:id
    }})
    return;
}
