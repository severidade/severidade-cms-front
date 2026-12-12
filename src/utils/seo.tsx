// src/utils/seo.ts
import type { ProjetoWP } from "../services/api";

export type ImagemACF =
  | string
  | false
  | {
      url?: string;
      sizes?: {
        thumbnail?: string;
        medium?: string;
        medium_large?: string;
        large?: string;
      };
    };

export type ProjetoCompleto = ProjetoWP & {
  slug?: string;
  content?: {
    rendered: string;
  };
  acf?: ProjetoWP["acf"] & {
    imagem_avatar?: ImagemACF;
    imagem_principal?: ImagemACF;
    imagem?: ImagemACF;
    capa?: ImagemACF;
    video_principal?: string;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
  };
};

export function extrairUrlImagem(campo?: ImagemACF): string | undefined {
  if (!campo) return undefined;
  if (typeof campo === "string") return campo;
  return campo.url;
}

export function getAvatar150(campo?: ImagemACF): string | undefined {
  if (!campo) return undefined;

  if (typeof campo === "object" && campo.sizes?.thumbnail) {
    return campo.sizes.thumbnail;
  }

  const urlOriginal = extrairUrlImagem(campo);
  if (!urlOriginal) return undefined;

  if (/-150x150\.[^.?]+(\?.*)?$/i.test(urlOriginal)) {
    return urlOriginal;
  }

  return urlOriginal.replace(/(\.[^.?]+)(\?.*)?$/, "-150x150$1$2");
}

export function getImagemPrincipal(
  projeto: ProjetoCompleto
): string | undefined {
  return (
    extrairUrlImagem(projeto.acf?.imagem_principal) ||
    extrairUrlImagem(projeto.acf?.imagem) ||
    extrairUrlImagem(projeto.acf?.capa) ||
    projeto._embedded?.["wp:featuredmedia"]?.[0]?.source_url
  );
}

export function garantirUrlAbsoluta(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url, window.location.origin).href;
  } catch {
    return url;
  }
}

export function limparHtml(html: string): string {
  const textoSemTags = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const textarea = document.createElement("textarea");
  textarea.innerHTML = textoSemTags;
  return textarea.value;
}

export function atualizarMetaTag(
  atributo: "property" | "name",
  chave: string,
  conteudo: string
) {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${atributo}="${chave}"]`
  );

  if (!conteudo) {
    if (tag) tag.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(atributo, chave);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", conteudo);
}