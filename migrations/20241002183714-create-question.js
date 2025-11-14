'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('question', { 
       survey_id: { type: Sequelize.UUID, allowNull: false },
      question_id: { type: Sequelize.INTEGER, autoIncrement: true, allowNull: false },
      question_description: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: true },
      updated_at: { type: Sequelize.DATE, allowNull: true }
      });
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.dropTable('question');
  }
};
