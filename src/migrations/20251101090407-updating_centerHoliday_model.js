'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      ALTER TABLE centerholidays 
      CHANGE COLUMN stateId state_id INT NOT NULL,
      CHANGE COLUMN cityId city_id INT NOT NULL,
      CHANGE COLUMN createdAt created_at DATE NOT NULL,
      CHANGE COLUMN updatedAt updated_at DATE  NULL;
      `)
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
