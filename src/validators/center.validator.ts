import {  z } from "zod";

export const centerShema=z.object({
    centerName:z.string().min(3),
    address:z.string().min(5),
    cityId:z.number(),
    stateId:z.number(),
    operationHours:z.number()

})