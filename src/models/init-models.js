import _sequelize from "sequelize";
const DataTypes = _sequelize.DataTypes;
import _test from  "./test.js";

export default function initModels(sequelize) {
  const test = _test.init(sequelize, DataTypes);


  return {
    test,
  };
}
