const DataTypes = require("sequelize").DataTypes;
const _SequelizeMeta = require("./SequelizeMeta");
const _refreshToken = require("./refreshToken");
const _test = require("./test");
const _user = require("./user");

function initModels(sequelize) {
  const SequelizeMeta = _SequelizeMeta(sequelize, DataTypes);
  const refreshToken = _refreshToken(sequelize, DataTypes);
  const test = _test(sequelize, DataTypes);
  const user = _user(sequelize, DataTypes);

  refreshToken.belongsTo(user, { as: "user", foreignKey: "user_id"});
  user.hasMany(refreshToken, { as: "refreshTokens", foreignKey: "user_id"});

  return {
    SequelizeMeta,
    refreshToken,
    test,
    user,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
