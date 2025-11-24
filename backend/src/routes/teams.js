const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");

const {
  createTeam,
  getTeams,
  updateTeam,
  deleteTeam
} = require("../controllers/teamController");

router.use(auth);

router.post("/", createTeam);
router.get("/", getTeams);
router.put("/:id", updateTeam);
router.delete("/:id", deleteTeam);

module.exports = router;
