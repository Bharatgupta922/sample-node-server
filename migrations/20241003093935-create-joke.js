'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('Joke', { 
      id: Sequelize.INTEGER,
      type: { type: Sequelize.STRING, allowNull: true },
      punchline: { type: Sequelize.STRING  },
      setup: { type: Sequelize.STRING },
      created_at: { type: Sequelize.DATE, allowNull: true },
      updated_at: { type: Sequelize.DATE, allowNull: true }
     });
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.dropTable('Joke');
  }
};
