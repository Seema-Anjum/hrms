const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const sequelize = require('../db');

const db = {}; 

fs.readdirSync(__dirname)
  .filter(file => file !== 'index.js' && file.endsWith('.js'))
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

// associations
if (db.organisation && db.user) {
  db.organisation.hasMany(db.user, { foreignKey: 'orgId' });
  db.user.belongsTo(db.organisation, { foreignKey: 'orgId' });
}

if (db.organisation && db.employee) {
  db.organisation.hasMany(db.employee, { foreignKey: 'orgId' });
  db.employee.belongsTo(db.organisation, { foreignKey: 'orgId' });
}

if (db.team && db.employeeTeam) {
  db.team.belongsToMany(db.employee, {
    through: db.employeeTeam,
    foreignKey: 'teamId'
  });

  db.employee.belongsToMany(db.team, {
    through: db.employeeTeam,
    foreignKey: 'employeeId'
  });
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;