import { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";

export default function NotFound() {
  useEffect(() => {
    document.title = "Página não encontrada — Marco Severo";
  }, []);

  return (
    <>
      <NavBar />

      <main style={{ width: "100%" }}>
        <section
          style={{
            textAlign: "center",
            paddingInline: "1.5rem",
            maxWidth: "720px",
            marginInline: "auto",
          }}
        >
          <h1 className="title">404</h1>
          <p className="subtitle">Página não encontrada.</p>

          <div style={{ marginTop: "2.4rem" }}>
            <Link
              to="/"
              style={{
                display: "inline-block",
                padding: "0.9rem 2rem",
                borderRadius: "6px",
                border: "1px solid var(--color-title-primary)",
                color: "var(--color-title-primary)",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              ← Voltar para a Home
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
