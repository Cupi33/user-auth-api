'use strict';

import { Model, DataTypes } from 'sequelize';

export default class profile extends Model {
  static init(sequelize) {
    return super.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
          allowNull: false
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          unique: true,      
          references: {
            model: 'user',
            key: 'id'
          }
        },
        full_name: {  
          type: DataTypes.STRING(30),
          allowNull: false,
          validate: {
            len: [5, 20] 
          }
        },
        dob: {
          type: DataTypes.DATEONLY,
          allowNull: false,
          validate: {
            isDate: true, 
            isBefore: new Date().toISOString().split('T')[0]
          }
        },
        gender: {
          type: DataTypes.CHAR(1),
          allowNull: false,
          validate: {
            isIn: [['M', 'F']] 
          }
        },
        occupation: {
          type: DataTypes.STRING(20),
          allowNull: true,
          validate: {
            len: [0, 20] 
          }
        },
        summary: {
          type: DataTypes.STRING(50),
          allowNull: true,
          validate: {
            len: [0, 50]  
          }
        }
      },
      {
        sequelize,
        tableName: 'profile',
        timestamps: true,
        underscored: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at' 
      }
    );
  }
}