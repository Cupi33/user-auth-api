import { Sequelize } from 'sequelize';
import testModel from './test.js'
import userModel from './user.js'
import refreshToken from './refreshToken.js'
import profileModel from './profile.js'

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
const user = userModel.init(sequelize)
const token = refreshToken.init(sequelize)
const profile = profileModel.init(sequelize)

//Define Relationship

//User-RefreshToken
user.hasMany(token,{
  foreignKey : 'user_id'
})

token.belongsTo(user)

//User-Profile
user.hasOne(profile)
profile.belongsTo(user)

//Export 
export default{
    sequelize,
    test,
    user,
    token,
    profile
} 