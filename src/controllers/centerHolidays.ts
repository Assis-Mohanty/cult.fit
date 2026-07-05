import { NextFunction, Request, Response } from "express";
import {  createIdempotencyKeyService, createMultipleHolidayService, deleteHolidayService, getHolidayService, getHolidaywithDateService, updateHolidayService } from "../services/centerholiday.service";
import { BadRequestError, InternalServerError } from "../utils/errors/app.error";

export const createHolidayHandler=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const holiday=await createIdempotencyKeyService(req.body);
        if(!holiday){
            throw new BadRequestError("invalid data for creating a holiday")
        }
        res.status(200).json({
            message:"holiday created successfully created",
            data:holiday
        })
        next();
    } catch (error) {
        throw new InternalServerError("Something went wrong while creating a holiday")
    }
}
export const createMultipleHolidayHandler=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const [startDate,endDate]=await (req.body.thedate).split(",").map((d:string)=>d.trim());
        const holidays=await createMultipleHolidayService(startDate,endDate,req.body)
        res.status(200).json({
            message:"succesfully bulkCreated holidays",
            data:holidays
        })
        next();
    } catch (error) {
        throw error
    }
}

export const getHolidayHandler=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const holiday=await getHolidayService(Number(req.params.id));
        // if(!holiday){
        //     throw new BadRequestError("Invalid id to fetch a holiday") 
        // }
        res.status(200).json({
            message:"success",
            data:holiday
        })
        next();
    } catch (error) {
        throw new InternalServerError("Something went wrong while fetching a holiday")
    }
}

export const getHolidaywithDateHandler = async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const centerHoliday=await getHolidaywithDateService(req.body.thedate);
        res.status(200).json({
            message:'successfully created a centerholiday',
            data:centerHoliday
        })
    } catch (error) {
        throw new BadRequestError("Something went wrong whwdasdile fetching a holiday")
    }
}



export const deleteHolidayHandler=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        await deleteHolidayService(Number(req.params.id));
        res.status(200).json({
            message:"succesfully deleted a holiday",
        })
        next();
    } catch (error) {
        throw new InternalServerError("Something went wrong while deleting a holiday")
    }
}

export const updateHolidayHandler=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const holiday=await updateHolidayService(Number(req.params.id),req.body);
        if(!holiday){
            throw new BadRequestError("Cannot update the data")
        }
        res.status(200).json({
            message:"succesfully updated a holiday",
            data:holiday
        })
    } catch (error) {
        throw new InternalServerError("Something went wrong while updating a holiday")
    }
}
