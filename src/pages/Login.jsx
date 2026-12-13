import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/movies";

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
    navigate(from, { replace: true });
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}