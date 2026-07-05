
export type createHolidayDTO={
    stateId:number
    cityId:number
    thedate:Date
    holiday:boolean
    idemKey?:string
}

export type createBlackoutDTO={
    stateId: null
    cityId:null
    thedate?:Date
    holiday:boolean
    idemKey?:string
}