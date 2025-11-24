
const express = require("express");
const router = express.Router();

const { registerOrg, login, logout } = require("../controllers/authController");
const auth = require("../middlewares/authMiddleware");

// public endpoints
router.post("/register-org", registerOrg);
router.post("/login", login);

// protected
router.post("/logout", auth, logout);

module.exports = router;
