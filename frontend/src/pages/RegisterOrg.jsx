import { useState } from "react";
import api from "../services/api";

export default function RegisterOrg() {
  const [orgName, setOrgName] = useState("");
  const [adminName, setAdminName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register-org", {
        orgName,
        name: adminName,
        email,
        password
      });

      alert("Organization Registered Successfully");

    } catch {
      alert("Registration failed");
    }
  };

  return (
    <form className="form" onSubmit={handleRegister}>
      <h2>Register Organization</h2>

      <label>Organization Name</label>
      <input
        value={orgName}
        onChange={(e) => setOrgName(e.target.value)}
        required
      />

      <label>Admin Name</label>
      <input
        value={adminName}
        onChange={(e) => setAdminName(e.target.value)}
        required
      />

      <label>Admin Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label>Admin Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Register</button>
    </form>
  );
}
