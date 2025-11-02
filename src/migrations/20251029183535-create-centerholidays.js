'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('centerholidays', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      stateId: {
        type: Sequelize.INTEGER,
        allowNull:false
      },
      cityId: {
        type: Sequelize.INTEGER,
        allowNull:false
      }, 
      holidayId:{
        references:{
          model:'centerholidays',
          key:'id'
        },
        type: Sequelize.INTEGER,
        allowNull:false
      },
      thedate: {
        type: Sequelize.DATE,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue:new Date
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('centerholidays');
  }
};