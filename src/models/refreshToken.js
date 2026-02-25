import { Model, DataTypes } from "sequelize";

export default class refreshToken extends Model {
  static init(sequelize) {
  return super.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'user',
        key: 'id'
      }
    },
    refresh_token: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "refresh_token_unique"
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'refreshToken',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "refresh_token",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "refresh_token" },
        ]
      },
      {
        name: "refresh_token_unique",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "refresh_token" },
        ]
      },
      {
        name: "fk_refreshToken_user",
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
    ]
  });
  }
}
