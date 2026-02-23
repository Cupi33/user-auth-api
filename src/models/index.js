import { Sequelize } from 'sequelize';
import testModel from './test.js'

const sequelize = new Sequelize(
  process.env.DB_NAME || 'node_project',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'mysql',
    dialect: 'mysql',
    logging: false,  // Set to console.log to see SQL queries
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

//Initialize Model
const test = testModel.init(sequelize, Sequelize)



//Export 
export default{
    sequelize,
    test
} 