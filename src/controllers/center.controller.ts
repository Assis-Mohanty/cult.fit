import { Request,Response,NextFunction } from "express";
import {  deleteCenterService, getCenterService, updateCenterService } from "../services/center.service";
import { createCenterDTO } from "../dto/createCenter.dto";
import { BadRequestError } from "../utils/errors/app.error";
import { createIdempotencyKeyService } from "../services/centerholiday.service";

export const createCenterHandler=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const centerBody=await createIdempotencyKeyService(req.body);
        if(!centerBody){
            throw new BadRequestError("Invalid input")
        }
        res.status(400).json({
            message:"created center successfully",
            data:centerBody
        })
        next();
    } catch (error) {
        res.status(201).json({
            message:"Something went wrong creating a center",
            error:error
        })
    }
}

export const getCenterHandler=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const centerBody=await getCenterService(Number(req.params.id));
        if(!centerBody){
            throw new BadRequestError("Invalid input")
        }
        res.status(400).json({
            message:"fetched center successfully",
            data:centerBody
        })
        next();
    } catch (error) {
        res.status(201).json({
            message:"Something went wrong while fetching a center",
            error:error
        })
    }
}


export const updateCenterHandler=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const centerBody:createCenterDTO=await updateCenterService(req.body,Number(req.params.id));
        if(!centerBody){
            throw new BadRequestError("Invalid input")
        }
        res.status(400).json({
            message:"updated center successfully",
            data:centerBody
        })
        next();
    } catch (error) {
        res.status(201).json({
            message:"Something went wrong while updating a center",
            error:error
        })
    }
    
}


export const deleteCenterHandler=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        await deleteCenterService(Number(req.params.id));
        res.status(200).json({
            message:"deleted center successfully"
        });
    } catch (error) {
        res.status(500).json({
            message:"Something went wrong while deleting a center",
            error:error
        });
    }
}

