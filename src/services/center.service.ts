import { createCenterDTO } from "../dto/createCenter.dto";
import { createCenterRepository, deleteCenterRepository, getCenterRepository, updateCenterRepository } from "../repository/center.repository";
import { InternalServerError } from "../utils/errors/app.error";
import { getHolidayService } from "./centerholiday.service";

export async function createCenterService(createCenter:createCenterDTO) {
    const center=await createCenterRepository(createCenter);
    return center;
}

export async function getCenterService(id:number) {
    try {
        const center = await getCenterRepository(id);
        return center
    } catch (error) {
        console.log(error)
        throw new InternalServerError("error in service layer")
    }
}

export async function createCenterHoliday(thedate:Date,) {
    const centerHoliday:createCenterDTO=await createCenterHoliday(thedate);
    return centerHoliday;

}

export async function updateCenterService(createCenter:createCenterDTO,id:number) {
    const center=await updateCenterRepository(createCenter,id);
    return center;
}

export async function deleteCenterService(id:number) {  
    await getHolidayService(id)
    await deleteCenterRepository(id);
    return;
}