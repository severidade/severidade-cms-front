import { NavLink } from "react-router-dom";
export default function NavBar() {
  return (
    <header style={{ marginBottom: "3rem" }}>
      <nav
        aria-label="Navegação principal"
        style={{
          display: "flex",
          gap: "2rem",
          justifyContent: "center",
          fontSize: "1.6rem",
        }}
      >
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            color: isActive
              ? "var(--color-title-primary)"
              : "var(--color-light-gray)",
            fontWeight: isActive ? 600 : 400,
            textDecoration: "none",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/projetos"
          style={({ isActive }) => ({
            color: isActive
              ? "var(--color-title-primary)"
              : "var(--color-light-gray)",
            fontWeight: isActive ? 600 : 400,
            textDecoration: "none",
          })}
        >
          Projetos
        </NavLink>
      </nav>
    </header>
  );
}
