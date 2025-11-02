'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      ALTER TABLE idempotencykeys
      CHANGE COLUMN holidayId holiday_id INT NOT NULL,
      CHANGE COLUMN updatedAt updated_at DATETIME NOT NULL,
      CHANGE COLUMN createdAt created_at DATETIME NOT NULL,
      DROP COLUMN idemKey;
    `);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      ALTER TABLE idempotencykeys
      CHANGE COLUMN holiday_id holidayId INT NOT NULL,
      CHANGE COLUMN updated_at updatedAt DATETIME NOT NULL,
      CHANGE COLUMN created_at createdAt DATETIME NOT NULL,
      ADD COLUMN idemKey VARCHAR(255);
    `);
  }
};
