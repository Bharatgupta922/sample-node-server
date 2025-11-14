"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("survey", {
      survey_id: { type: sequelize.UUID, allowNull: false, primaryKey: true },
      survey_name: { type: Sequelize.TEXT, allowNull: false },
      total_survey_taken: { type: Sequelize.TEXT, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: true },
      updated_at: { type: Sequelize.DATE, allowNull: true },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("survey");
  },
};
