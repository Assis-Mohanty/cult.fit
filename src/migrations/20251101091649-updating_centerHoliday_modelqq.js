'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      ALTER TABLE centerholidays
      MODIFY COLUMN idem_key VARCHAR(255) NULL;
    `);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      ALTER TABLE centerholidays
      MODIFY COLUMN idem_key VARCHAR(255) NOT NULL;
    `);
  }
};
