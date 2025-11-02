'use strict';
import { Model,InferAttributes,InferCreationAttributes,CreationOptional} from "sequelize";
import sequelize from "./sequelize";

class IdempotencyKey extends Model <InferAttributes<IdempotencyKey>,InferCreationAttributes<IdempotencyKey>>{
    declare id:CreationOptional<number>
    declare idemKey:string
    declare createdAt:CreationOptional<Date>
    declare updatedAt:CreationOptional<Date>
    declare holidayId:number
}

IdempotencyKey.init({
  id:{
    type:"INTEGER",
    allowNull:false,
    autoIncrement:true,
    primaryKey:true
  },
  idemKey:{
    type:"STRING",
    allowNull:false
  },
  holidayId:{
    type:"INTEGER",
    allowNull:false
  },
  createdAt:{
    type:"DATE",
    allowNull:false,
    defaultValue:new Date()
  },
 updatedAt:{
  type:"DATE"
 }

},{
  tableName:"idempotencykeys",
  sequelize:sequelize,
  underscored:true
})


export default IdempotencyKey