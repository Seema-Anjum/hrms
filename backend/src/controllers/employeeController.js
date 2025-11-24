const { Employee, EmployeeTeam, Team, Log } = require("../db");

async function logAction(userId, orgId, action, meta = {}) {
  await Log.create({ user_id: userId, organisation_id: orgId, action, meta });
}

module.exports = {

  createEmployee: async (req, res, next) => {
    try {
      const orgId = req.user.organisation_id;
      const { first_name, last_name, email, phone } = req.body;

      if (!first_name || !last_name)
        return res.status(400).json({ message: "Missing fields" });

      const emp = await Employee.create({
        organisation_id: orgId,
        first_name,
        last_name,
        email,
        phone,
      });

      await logAction(req.user.id, orgId, "employee_created", { employee_id: emp.id });

      res.json(emp);
    } catch (err) { next(err); }
  },

  getEmployees: async (req, res, next) => {
    try {
      const orgId = req.user.organisation_id;

      const employees = await Employee.findAll({
        where: { organisation_id: orgId },
        include: { model: Team }
      });

      res.json(employees);
    } catch (err) { next(err); }
  },

  updateEmployee: async (req, res, next) => {
    try {
      const { id } = req.params;
      const orgId = req.user.organisation_id;

      const employee = await Employee.findOne({ where: { id, organisation_id: orgId } });
      if (!employee) return res.status(404).json({ message: "Not found" });

      await employee.update(req.body);

      await logAction(req.user.id, orgId, "employee_updated", { employee_id: id });

      res.json(employee);
    } catch (err) { next(err); }
  },

  deleteEmployee: async (req, res, next) => {
    try {
      const { id } = req.params;
      const orgId = req.user.organisation_id;

      const employee = await Employee.findOne({ where: { id, organisation_id: orgId } });
      if (!employee) return res.status(404).json({ message: "Not found" });

      await employee.destroy();

      await logAction(req.user.id, orgId, "employee_deleted", { employee_id: id });

      res.json({ message: "Employee deleted" });
    } catch (err) { next(err); }
  },

  /** batch assignment */
  assignTeams: async (req, res, next) => {
    try {
      const { employee_id, team_ids } = req.body;
      const orgId = req.user.organisation_id;

      const employee = await Employee.findOne({ where: { id: employee_id, organisation_id: orgId } });
      if (!employee) return res.status(404).json({ message: "Invalid employee" });

      const teams = await Team.findAll({ where: { id: team_ids, organisation_id: orgId } });
      if (teams.length !== team_ids.length)
        return res.status(400).json({ message: "Invalid team(s)" });

      await EmployeeTeam.destroy({ where: { employee_id } });

      for (const t of team_ids)
        await EmployeeTeam.create({ employee_id, team_id: t });

      await logAction(req.user.id, orgId, "employee_team_updated", {
        employee_id,
        team_ids
      });

      res.json({ message: "Teams assigned" });

    } catch (err) { next(err); }
  }
};
