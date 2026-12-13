import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";
import { getProjetoBySlug } from "../services/api";
import {
  atualizarMetaTag,
  garantirUrlAbsoluta,
  limparHtml,
} from "../utils/seo";

import {
  extrairUrlImagem,
  getAvatar150,
  getImagemPrincipal,
  extrairUrlLink,
} from "../utils/customFields";

export default function Project() {
  const { slug } = useParams<{ slug: string }>();
  const [copiado, setCopiado] = useState(false);

  const {
    data: projeto,
    isLoading: carregando,
    error,
  } = useQuery({
    queryKey: ["projeto", slug],
    queryFn: () => getProjetoBySlug(slug!),
    enabled: Boolean(slug),
  });

  const erro = error instanceof Error ? error.message : null;

  useEffect(() => {
    if (!projeto) return;

    const tituloLimpo = limparHtml(projeto.title.rendered);
    const slugCompartilhamento = projeto.slug || slug || "";
    const urlOriginal = garantirUrlAbsoluta(
      extrairUrlImagem(projeto.acf?.imagem_avatar)
    );
    const urlThumb = garantirUrlAbsoluta(
      getAvatar150(projeto.acf?.imagem_avatar)
    );
    const urlAtual = window.location.href;

    const aplicarMetaTags = (imagemFinal: string) => {
      document.title = `${tituloLimpo} — Marco Severo`;

      atualizarMetaTag("name", "description", slugCompartilhamento);
      atualizarMetaTag("property", "og:site_name", "Marco Severo");
      atualizarMetaTag("property", "og:type", "article");
      atualizarMetaTag("property", "og:title", tituloLimpo);
      atualizarMetaTag("property", "og:description", slugCompartilhamento);
      atualizarMetaTag("property", "og:url", urlAtual);
      atualizarMetaTag("property", "og:image", imagemFinal);
      atualizarMetaTag("property", "og:image:width", "150");
      atualizarMetaTag("property", "og:image:height", "150");

      atualizarMetaTag("name", "twitter:card", "summary");
      atualizarMetaTag("name", "twitter:title", tituloLimpo);
      atualizarMetaTag("name", "twitter:description", slugCompartilhamento);
      atualizarMetaTag("name", "twitter:image", imagemFinal);
    };

    if (!urlThumb || urlThumb === urlOriginal) {
      aplicarMetaTags(urlOriginal);
      return;
    }

    aplicarMetaTags(urlThumb);

    const imgTeste = new Image();
    imgTeste.onerror = () => {
      aplicarMetaTags(urlOriginal);
    };
    imgTeste.src = urlThumb;
  }, [projeto, slug]);

  const videoPrincipal = projeto?.acf?.video_principal;
  const imagemPrincipal = projeto ? getImagemPrincipal(projeto) : undefined;
  const slugProjeto = projeto?.slug || slug || "";
  const tituloLimpo = projeto ? limparHtml(projeto.title.rendered) : "";
  const isArquivoVideo = Boolean(
    videoPrincipal && /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoPrincipal)
  );

  const linkGithub = extrairUrlLink(projeto?.acf?.link_do_github);
  const linkSite = extrairUrlLink(projeto?.acf?.link_do_site);

  async function handleCompartilhar() {
    const urlAtual = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: tituloLimpo,
          text: slugProjeto,
          url: urlAtual,
        });
        return;
      } catch {
        // Usuário cancelou ou navegador bloqueou o diálogo nativo
      }
    }

    try {
      await navigator.clipboard.writeText(urlAtual);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      // Fallback silencioso caso clipboard não esteja disponível
    }
  }

  return (
    <>
      <NavBar />

      <main style={{ width: "100%" }}>
        {carregando && (
          <section style={{ paddingInline: "1.5rem", textAlign: "center" }}>
            <p className="subtitle">Carregando projeto...</p>
          </section>
        )}

        {erro && (
          <section style={{ paddingInline: "1.5rem", textAlign: "center" }}>
            <p className="subtitle" style={{ color: "#ff6b6b" }}>
              {erro}
            </p>
          </section>
        )}

        {!carregando && !erro && !projeto && (
          <section
            style={{
              paddingInline: "1.5rem",
              maxWidth: "720px",
              marginInline: "auto",
              textAlign: "center",
            }}
          >
            <p className="subtitle">Projeto não encontrado.</p>
            <Link
              to="/projetos"
              style={{
                display: "inline-block",
                marginTop: "1.6rem",
                color: "var(--color-title-primary)",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              ← Voltar para projetos
            </Link>
          </section>
        )}

        {!carregando && !erro && projeto && (
          <article
            style={{
              width: "100%",
              maxWidth: "720px",
              marginInline: "auto",
              paddingInline: "1.5rem",
              textAlign: "left",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "2rem",
              }}
            >
              <Link
                to="/projetos"
                style={{
                  fontSize: "1.4rem",
                  color: "var(--color-light-gray)",
                  textDecoration: "none",
                }}
              >
                ← Voltar para projetos
              </Link>

              <button
                type="button"
                onClick={handleCompartilhar}
                style={{
                  background: "transparent",
                  border: "1px solid var(--color-title-primary)",
                  color: "var(--color-title-primary)",
                  borderRadius: "6px",
                  padding: "0.5rem 1.2rem",
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {copiado ? "Link copiado!" : "Compartilhar"}
              </button>
            </div>

            <h1
              className="title"
              style={{ textAlign: "left", marginBottom: "1.2rem" }}
              dangerouslySetInnerHTML={{ __html: projeto.title.rendered }}
            />

            {projeto.acf?.lead && (
              <p
                className="subtitle"
                style={{
                  textAlign: "left",
                  marginBottom: "2rem",
                  lineHeight: 1.5,
                }}
              >
                {projeto.acf.lead}
              </p>
            )}

            {videoPrincipal ? (
              isArquivoVideo ? (
                <video
                  src={videoPrincipal}
                  controls
                  playsInline
                  style={{
                    width: "100%",
                    borderRadius: "8px",
                    marginBottom: "2.4rem",
                    display: "block",
                  }}
                />
              ) : (
                <div
                  style={{
                    position: "relative",
                    paddingBottom: "56.25%",
                    height: 0,
                    overflow: "hidden",
                    borderRadius: "8px",
                    marginBottom: "2.4rem",
                  }}
                >
                  <iframe
                    src={videoPrincipal}
                    title={tituloLimpo}
                    allowFullScreen
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />
                </div>
              )
            ) : (
              imagemPrincipal && (
                <img
                  src={imagemPrincipal}
                  alt={tituloLimpo}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    marginBottom: "2.4rem",
                    display: "block",
                  }}
                />
              )
            )}

            {(linkGithub || linkSite) && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "2.4rem",
                }}
              >
                {linkGithub && (
                  <a
                    href={linkGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      padding: "0.9rem 2rem",
                      borderRadius: "6px",
                      border: "1px solid var(--color-title-primary)",
                      color: "var(--color-title-primary)",
                      fontSize: "1.4rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Ver GitHub
                  </a>
                )}

                {linkSite && (
                  <a
                    href={linkSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      padding: "0.9rem 2rem",
                      borderRadius: "6px",
                      border: "1px solid var(--color-title-primary)",
                      color: "var(--color-title-primary)",
                      fontSize: "1.4rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Visitar o site
                  </a>
                )}
              </div>
            )}

            {projeto.content?.rendered && (
              <div
                style={{
                  fontSize: "1.6rem",
                  lineHeight: 1.7,
                  display: "grid",
                  gap: "1.4rem",
                }}
                dangerouslySetInnerHTML={{ __html: projeto.content.rendered }}
              />
            )}
          </article>
        )}
      </main>

      <Footer />
    </>
  );
}
