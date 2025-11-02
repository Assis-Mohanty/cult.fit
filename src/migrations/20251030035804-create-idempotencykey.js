'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('idempotencykeys', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
idemKey:{
      type: Sequelize.STRING,
      allowNull:false
    },
    holidayId:{
      // references:{
      //   model:'centerholidays',
      //   key:'id'
      // },
      type: Sequelize.INTEGER,
      allowNull:false
    },
    createdAt:{
      type: Sequelize.DATE,
      allowNull:false,
      defaultValue:new Date()
    },
  updatedAt:{
    type: Sequelize.DATE
    
  }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('idempotencykeys');
  }
};