'use strict';
import { Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes} from 'sequelize';
import sequelize from './sequelize';

class CenterHolidays extends Model<InferAttributes<CenterHolidays>,InferCreationAttributes<CenterHolidays>>{
    declare id:CreationOptional<number>;
    declare stateId:number
    declare cityId:number
    declare holiday:boolean
    declare thedate:Date
    declare createdAt:CreationOptional<Date>
    declare updatedAt:CreationOptional<Date>
    declare idemKey:CreationOptional<string>
}


CenterHolidays.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
          stateId: {
            type: DataTypes.INTEGER,
            allowNull: false
          },
          cityId: {
            type: DataTypes.INTEGER,
            allowNull: false
          },
          holiday: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
          },
          thedate: {
            type: DataTypes.DATEONLY,
            allowNull:false
          },
          createdAt: {
            allowNull: false,
            type: DataTypes.DATE,
            defaultValue: new Date()
          },
          updatedAt: {
            allowNull: true,
            type: DataTypes.DATE
          },
          idemKey: {
            allowNull: true,
            type: DataTypes.STRING,
            field: 'idem_key'
          }
},{
    tableName:'centerholidays',
    sequelize:sequelize,
    underscored:true,
    paranoid:false,
    timestamps:true
})

export default CenterHolidays