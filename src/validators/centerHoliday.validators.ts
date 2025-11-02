import { z } from "zod";

export const holidaySchema=z.object({
    stateId:z.number(),
    cityId:z.number(),
    thedate:z.coerce.date(),
    holiday:z.boolean(),
})

export const bulkCreateHolidaySchema=z.object({
    stateId:z.number(),
    cityId:z.number(),
    thedate:z.string(),
    holiday:z.boolean(),
})