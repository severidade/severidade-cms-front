// Funções responsáveis por tratar os campos customizados oriundos do plugin ACF/SCF

import type { ImagemACF, ProjetoCompleto } from "../types/wordpressApi";

export function extrairUrlImagem(campo?: ImagemACF): string | undefined {
  if (!campo) return undefined;
  if (typeof campo === "string") return campo;
  return campo.url;
}

// export function extrairUrlLink(campo: unknown): string | undefined {
//   if (!campo) return undefined;

//   if (typeof campo === "string") {
//     const urlLimpa = campo.trim();
//     return urlLimpa || undefined;
//   }

//   if (typeof campo === "object" && "url" in campo) {
//     const url = (campo as { url?: unknown }).url;
//     return typeof url === "string" && url.trim() ? url.trim() : undefined;
//   }

//   return undefined;
// }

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
