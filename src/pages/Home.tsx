import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";
import { getPaginaBySlug } from "../services/api";
import { atualizarMetaTag } from "../utils/seo";

export default function Home() {
  const {
    data: homeData,
    isLoading: carregando,
    error,
  } = useQuery({
    queryKey: ["pagina", "home"],
    queryFn: () => getPaginaBySlug("home"),
  });

  const erro = error instanceof Error ? error.message : null;

  useEffect(() => {
    document.title = "Marco Severo — Portfólio";
    atualizarMetaTag("name", "description", "Portfólio de Marco Severo");
    atualizarMetaTag("property", "og:type", "website");
    atualizarMetaTag("property", "og:title", "Marco Severo — Portfólio");
    atualizarMetaTag("property", "og:description", "Portfólio de Marco Severo");
    atualizarMetaTag("property", "og:url", window.location.href);
    atualizarMetaTag("property", "og:image", "");
    atualizarMetaTag("name", "twitter:image", "");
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
          {carregando && <p className="subtitle">Carregando...</p>}

          {erro && (
            <p className="subtitle" style={{ color: "#ff6b6b" }}>
              {erro}
            </p>
          )}

          {!carregando && !erro && !homeData && (
            <p className="subtitle">Página "home" não encontrada na API.</p>
          )}

          {!carregando && !erro && homeData && (
            <>
              <h1
                className="title"
                dangerouslySetInnerHTML={{ __html: homeData.title.rendered }}
              />

              {homeData.content?.rendered && (
                <div
                  className="subtitle"
                  dangerouslySetInnerHTML={{
                    __html: homeData.content.rendered,
                  }}
                />
              )}

              <div style={{ marginTop: "2.4rem" }}>
                <Link
                  to="/projetos"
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
                  Ver todos os projetos →
                </Link>
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
