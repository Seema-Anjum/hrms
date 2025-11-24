const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Organisation, User } = require("../db");

// REGISTER ORG + ADMIN USER
exports.registerOrg = async (req, res) => {
  try {
    const { orgName, name, email, password } = req.body;

    if (!orgName || !name || !email || !password)
      return res.status(400).json({ message: "Missing fields" });

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: "Account exists" });

    const org = await Organisation.create({ name: orgName });
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password_hash: hashed,
      role: "admin",
      organisation_id: org.id,
    });

    const token = jwt.sign(
      {
        id: user.id,
        organisation_id: org.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ message: "Success", token, user, organisation: org });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// LOGIN USER
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Missing fields" });

    const user = await User.findOne({ where: { email } });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {
        id: user.id,
        organisation_id: user.organisation_id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ message: "Login successful", token, user });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// LOGOUT (client-side token delete)
exports.logout = async (req, res) => {
  return res.json({ message: "Logged out" });
};
