import { NavLink, Outlet } from "react-router";
import { useAuth } from "../auth";

const linkStyle = ({ isActive }) => ({
  fontWeight: isActive ? "bold" : "normal",
  marginRight: "12px",
});

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav>
        <NavLink to="/" end style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/movies" style={linkStyle}>
          Movies
        </NavLink>
        {user ? (
          <>
            <span style={{ marginRight: "12px" }}>{user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login" style={linkStyle}>
            Login
          </NavLink>
        )}
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}