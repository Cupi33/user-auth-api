'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

     await queryInterface.createTable('refreshToken', {
       id: {
        type : Sequelize.INTEGER,
        autoIncrement : true,
        primaryKey : true,
        allowNull : false
       },
       user_id : {
        type : Sequelize.INTEGER,
        allowNull : false
       },
       refresh_token: {
        type : Sequelize.STRING(255),
        unique : true,
        allowNull : false
       },
       expires_at : {
        type : Sequelize.DATE,
        allowNull : false
       },
       created_at : {
        type : Sequelize.DATE,
        allowNull : false,
        defaultValue : Sequelize.literal('CURRENT_TIMESTAMP')
       },
       updated_at : {
        type : Sequelize.DATE,
        allowNull : true,
        defaultValue : Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
       }
      });

      //add index
      await queryInterface.addIndex('refreshToken',['refresh_token'],{
        unique : true,
        name : 'refresh_token_unique'
      })

      //add foreign key constraint
      await queryInterface.addConstraint('refreshToken',{
        fields : ['user_id'],
        type: 'foreign key',
        name : 'fk_refreshToken_user',
        references : {
          table : 'user',
          field : 'id'
        },
        onDelete : 'CASCADE',
        onUpdate : 'CASCADE'
      },)

  },

  async down (queryInterface, Sequelize) {
   
    await queryInterface.dropTable('refreshToken');

  }
};
