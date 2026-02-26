'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('profile', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'user',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      full_name: {
        type: Sequelize.STRING(30),
        allowNull: false
      },
      dob: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      gender: {
        type: Sequelize.ENUM('M', 'F'),
        allowNull: false
      },
      occupation: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      summary: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Add indexes
    await queryInterface.addIndex('profile', ['user_id'], {
      unique: true,
      name: 'profile_user_id_unique'
    });

    await queryInterface.addIndex('profile', ['full_name'], {
      name: 'full_name_search'
    });

    await queryInterface.addIndex('profile', ['summary'], {
      name: 'summary_search'
    });

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('profile');
  }
};