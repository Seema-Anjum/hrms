const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./hrms.db",
  logging: false,
});

// MODELS
const Organisation = sequelize.define("Organisation", {
  name: DataTypes.STRING,
});

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  password_hash: DataTypes.STRING,
  role: DataTypes.STRING,
});

// RELATIONS
Organisation.hasMany(User, { foreignKey: "organisation_id" });
User.belongsTo(Organisation, { foreignKey: "organisation_id" });

module.exports = {
  sequelize,
  Organisation,
  User,
};
