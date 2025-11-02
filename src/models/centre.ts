'use strict';
import { Model, InferAttributes, InferCreationAttributes, CreationOptional} from 'sequelize';
import sequelize from './sequelize';


class Centre extends Model<InferAttributes<Centre>,InferCreationAttributes<Centre>>{
  declare id:CreationOptional<number>;
  declare centerName:string;
  declare address:string;
  declare cityId:number;
  declare stateId:number;
  declare operationHours:number
  declare createdAt:CreationOptional<Date>
  declare updatedAt:CreationOptional<Date>

}

Centre.init({
  id:{
    type:"INTEGER",
    autoIncrement:true,
    primaryKey:true
  },
  centerName:{
    type:"STRING",
    allowNull:false
  },
  address:{
    type:"STRING",
    allowNull:false
  },
  cityId:{
    type:"INTEGER",
    allowNull:false
  },
  stateId:{
    type:"INTEGER",
    allowNull:false
  },
  operationHours:{
    type:"INTEGER",
    allowNull:false,
    defaultValue:null
  },
  createdAt:{
      type:"DATE",
      defaultValue: new Date()
    },
  updatedAt:{
    type:"DATE",
    defaultValue:new Date()
  }


},{
    tableName:"centers",
    sequelize:sequelize,
    underscored:true,
    timestamps:true
  })


export default Centre;