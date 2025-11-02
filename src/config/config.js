'use strict';

require('dotenv').config(); // <-- this is critical!

// dotenv.config();
module.exports = {
  development: {
    username: process.env.DB_USER || 'cult',
    password: process.env.DB_PASSWORD || 'cult',
    database: process.env.DB_NAME || 'center_dev',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
  },
  up: async (queryInterface, Sequelize) => {
    // migration code
  },
  down: async (queryInterface, Sequelize) => {
    // revert code
  }
};