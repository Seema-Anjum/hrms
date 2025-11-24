const { Team, Employee, Log } = require("../db");

async function logAction(userId, orgId, action, meta = {}) {
  await Log.create({ user_id: userId, organisation_id: orgId, action, meta });
}

module.exports = {

  createTeam: async (req, res, next) => {
    try {
      const orgId = req.user.organisation_id;
      const { name, description } = req.body;

      if (!name) return res.status(400).json({ message: "Name required" });

      const team = await Team.create({ organisation_id: orgId, name, description });

      await logAction(req.user.id, orgId, "team_created", { team_id: team.id });

      res.json(team);
    } catch (err) { next(err); }
  },

  getTeams: async (req, res, next) => {
    try {
      const orgId = req.user.organisation_id;

      const teams = await Team.findAll({
        where: { organisation_id: orgId },
        include: { model: Employee }
      });

      res.json(teams);
    } catch (err) { next(err); }
  },

  updateTeam: async (req, res, next) => {
    try {
      const { id } = req.params;
      const orgId = req.user.organisation_id;

      const team = await Team.findOne({ where: { id, organisation_id: orgId } });
      if (!team) return res.status(404).json({ message: "Not found" });

      await team.update(req.body);

      await logAction(req.user.id, orgId, "team_updated", { team_id: id });

      res.json(team);
    } catch (err) { next(err); }
  },

  deleteTeam: async (req, res, next) => {
    try {
      const { id } = req.params;
      const orgId = req.user.organisation_id;

      const team = await Team.findOne({ where: { id, organisation_id: orgId } });
      if (!team) return res.status(404).json({ message: "Not found" });

      await team.destroy();

      await logAction(req.user.id, orgId, "team_deleted", { team_id: id });

      res.json({ message: "Team deleted" });
    } catch (err) { next(err); }
  }
};
