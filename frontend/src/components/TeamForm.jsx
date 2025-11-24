import { useState } from "react";
import "./index.css";

export default function TeamForm({ onSubmit, initial = {} }) {
  const [name, setName] = useState(initial.name || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name });
    setName("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Create / Edit Team</h3>

      <label>Team Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <button type="submit">Save</button>
    </form>
  );
}
