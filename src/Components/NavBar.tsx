// import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSocialLinks } from "../services/api";
import { extrairSocialLinks } from "../utils/customFields";

const REDES_NAVBAR = [
  { key: "social_linkedin", fallbackName: "Linkedin" },
  { key: "social_github", fallbackName: "GitHub" },
  { key: "social_codepen", fallbackName: "Codepen" },
  { key: "social_behance", fallbackName: "Behance" },
] as const;

export default function NavBar() {
  const { data: socialData } = useQuery({
    queryKey: ["pagina", "social-links"],
    queryFn: getSocialLinks,
  });

  const socialLinks = extrairSocialLinks(socialData, REDES_NAVBAR);
  // useEffect(() => {
  //   if (!socialData) return;
  //   console.log("1. Bruto da API (socialData):", socialData);
  //   console.log("2. Campos ACF (socialData.acf):", socialData.acf);
  //   console.log("3. Array final montado (socialLinks):", socialLinks);
  // }, [socialData, socialLinks]);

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

      <div>
        <ul className="container_social">
          {socialLinks.map((item) => (
            <li key={item.name}>
              <a
                className={item.name.toLowerCase()}
                target="_blank"
                href={item.href}
                rel="noreferrer"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="contexto_pais">Brasil</div>
      </div>
    </header>
  );
}
