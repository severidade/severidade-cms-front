import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";
import { getProjetos } from "../services/api";
import {
  atualizarMetaTag,
  extrairUrlImagem,
  getAvatar150,
  type ProjetoCompleto,
} from "../utils/seo";

export default function Projects() {
  const [projetos, setProjetos] = useState<ProjetoCompleto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Projetos — Marco Severo";
    atualizarMetaTag("name", "description", "Projetos de Marco Severo");
    atualizarMetaTag("property", "og:type", "website");
    atualizarMetaTag("property", "og:title", "Projetos — Marco Severo");
    atualizarMetaTag("property", "og:description", "Projetos de Marco Severo");
    atualizarMetaTag("property", "og:url", window.location.href);
    atualizarMetaTag("property", "og:image", "");
    atualizarMetaTag("name", "twitter:image", "");

    let ativo = true;

    getProjetos()
      .then((dados) => {
        if (ativo) setProjetos(dados);
      })
      .catch((err: unknown) => {
        if (ativo) {
          setErro(
            err instanceof Error
              ? err.message
              : "Erro ao carregar a lista de projetos."
          );
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <>
      <NavBar />

      <main style={{ width: "100%" }}>
        <section style={{ width: "100%", paddingInline: "1.5rem" }}>
          <h1 className="title">Projetos</h1>

          {carregando && <p className="subtitle">Carregando projetos...</p>}

          {erro && (
            <p className="subtitle" style={{ color: "#ff6b6b" }}>
              {erro}
            </p>
          )}

          {!carregando && !erro && (
            <ul
              style={{
                marginTop: "2rem",
                maxWidth: "640px",
                marginInline: "auto",
              }}
            >
              {projetos.length === 0 ? (
                <li style={{ textAlign: "center" }}>
                  Nenhum projeto publicado encontrado.
                </li>
              ) : (
                projetos.map((projeto) => {
                  const rotaProjeto = projeto.slug || String(projeto.id);
                  const avatarOriginal = extrairUrlImagem(
                    projeto.acf?.imagem_avatar
                  );
                  const avatarThumb = getAvatar150(projeto.acf?.imagem_avatar);

                  return (
                    <li
                      key={projeto.id}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "1.4rem",
                        marginBottom: "2.4rem",
                        textAlign: "left",
                      }}
                    >
                      <Link
                        to={`/projetos/${rotaProjeto}`}
                        style={{ textDecoration: "none", flexShrink: 0 }}
                      >
                        {avatarThumb ? (
                          <img
                            src={avatarThumb}
                            alt={projeto.title.rendered}
                            onError={(e) => {
                              if (
                                avatarOriginal &&
                                e.currentTarget.src !== avatarOriginal
                              ) {
                                e.currentTarget.src = avatarOriginal;
                              }
                            }}
                            style={{
                              width: "90px",
                              height: "90px",
                              borderRadius: "8px",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        ) : (
                          <span
                            style={{ fontSize: "2.8rem", lineHeight: 1 }}
                            aria-hidden="true"
                          >
                            😊
                          </span>
                        )}
                      </Link>

                      <div>
                        <h3
                          style={{
                            fontSize: "1.8rem",
                            fontWeight: 600,
                            color: "var(--color-title-primary)",
                            lineHeight: 1.3,
                            marginBottom: "0.4rem",
                          }}
                        >
                          <Link
                            to={`/projetos/${rotaProjeto}`}
                            style={{
                              color: "inherit",
                              textDecoration: "none",
                            }}
                            dangerouslySetInnerHTML={{
                              __html: projeto.title.rendered,
                            }}
                          />
                        </h3>

                        {projeto.acf?.lead ? (
                          <p style={{ fontSize: "1.4rem", lineHeight: 1.5 }}>
                            {projeto.acf.lead}
                          </p>
                        ) : (
                          projeto.excerpt?.rendered && (
                            <div
                              style={{ fontSize: "1.4rem", lineHeight: 1.5 }}
                              dangerouslySetInnerHTML={{
                                __html: projeto.excerpt.rendered,
                              }}
                            />
                          )
                        )}

                        <Link
                          to={`/projetos/${rotaProjeto}`}
                          style={{
                            display: "inline-block",
                            marginTop: "0.6rem",
                            fontSize: "1.3rem",
                            fontWeight: 600,
                            color: "var(--color-title-primary)",
                            textDecoration: "none",
                          }}
                        >
                          Ver projeto →
                        </Link>
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
