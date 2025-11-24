import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

export default function Login({ setToken }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const navigate = useNavigate();

  const [form, setForm] = useState({
    orgName: "",
    name: "",
    email: "",
    password: ""
  });

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (mode === "login") {
        res = await api.post("/auth/login", {
          email: form.email,
          password: form.password
        });
      } else {
        res = await api.post("/auth/register-org", {
          orgName: form.orgName,
          name: form.name,
          email: form.email,
          password: form.password
        });
      }

      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);

      mode === "login"
        ? alert("Logged in")
        : navigate("/dashboard");

    } catch (err) {
      console.error("Auth error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Error. Check your details.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card animate">
        <h2 className="title">
          {mode === "signup" ? "Create Account" : "Welcome Back"}
        </h2>

        <p className="subtitle">
          {mode === "signup"
            ? "Create your organisation"
            : "Sign in to continue"}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <>
              <div className="input-group">
                <input
                  type="text"
                  required
                  value={form.orgName}
                  onChange={update("orgName")}
                  placeholder=" "
                />
                <label>Organisation Name</label>
              </div>

              <div className="input-group">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder=" "
                />
                <label>Your Name</label>
              </div>
            </>
          )}

          <div className="input-group">
            <input
              type="email"
              required
              value={form.email}
              onChange={update("email")}
              placeholder=" "
            />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              required
              value={form.password}
              onChange={update("password")}
              placeholder=" "
            />
            <label>Password</label>
          </div>

          <button className="btn-login" type="submit">
            {mode === "signup" ? "Create Account" : "Login"}
          </button>
        </form>

        <p className="toggle-link" onClick={() =>
          setMode(mode === "login" ? "signup" : "login")
        }>
          {mode === "signup"
            ? "Already have an account? Login"
            : "New here? Create an account"}
        </p>
      </div>
    </div>
  );
}
