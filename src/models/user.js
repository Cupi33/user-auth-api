import { Model, DataTypes } from 'sequelize';

class User extends Model {
  // You can add custom methods here if needed
  static associate(models) {
    // Define associations here
    // this.hasMany(models.RefreshToken, { foreignKey: 'user_id' });
  }
}

// Export the class (don't initialize here)
export default (sequelize) => {
  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      username: {
        type: DataTypes.STRING(50),
        unique: true,
        allowNull: false
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      role: {
        type: DataTypes.STRING(10),
        allowNull: false,
        defaultValue: 'user',
        validate: {
          isValidRole(value) {
            if (value !== 'admin' && value !== 'user') {
              throw new Error('Role must be either "admin" or "user"');
            }
          }
        }
      }
    },
    {
      sequelize,
      tableName: 'user',
      timestamps: true,
      paranoid: true,
      underscored: true,
      createdAt : 'created_at',
      updatedAt : 'updated_at',
      deletedAt : 'deleted_at'
    }
  );

  return User;
};