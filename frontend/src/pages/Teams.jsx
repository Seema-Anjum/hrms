import { useEffect, useState } from "react";
import api from "../services/api";
import TeamForm from "../components/TeamForm";
import "./index.css";

export default function Teams() {
  const [teams, setTeams] = useState([]);

  const loadTeams = async () => {
    const res = await api.get("/api/teams");
    setTeams(res.data);
  };

  const addTeam = async (data) => {
    await api.post("/api/teams", data);
    loadTeams();
  };

  useEffect(() => {
    loadTeams();
  }, []);

  return (
    <div className="page">
      <div className="login-card">
      <h2>Teams</h2>

      <TeamForm onSubmit={addTeam} />

      <ul>
        {teams.map((t) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
    </div>
    </div>
  );
}
