const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");

const {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
  assignTeams
} = require("../controllers/employeeController");

router.use(auth);

router.post("/", createEmployee);
router.get("/", getEmployees);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

router.post("/assign", assignTeams);

module.exports = router;
