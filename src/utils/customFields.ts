// Funções responsáveis por tratar os campos customizados oriundos do plugin ACF/SCF

import type {
  ImagemACF,
  ProjetoCompleto,
  SocialLinksWP,
  SocialLinkItem,
} from "../types/wordpressApi";

export function extrairUrlImagem(campo?: ImagemACF): string | undefined {
  if (!campo) return undefined;
  if (typeof campo === "string") return campo;
  return campo.url;
}

export function extrairUrlLink(campo: unknown): string | undefined {
  if (!campo) return undefined;

  if (typeof campo === "string") {
    const urlLimpa = campo.trim();
    return urlLimpa || undefined;
  }

  if (typeof campo === "object" && "url" in campo) {
    const url = (campo as { url?: unknown }).url;
    return typeof url === "string" && url.trim() ? url.trim() : undefined;
  }

  return undefined;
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

export function extrairSocialLinks(
  dados: SocialLinksWP | null | undefined,
  redes: ReadonlyArray<{
    key:
      "social_linkedin" | "social_github" | "social_codepen" | "social_behance";
    fallbackName: string;
  }>
): SocialLinkItem[] {
  const acf = dados?.acf;
  if (!acf) return [];

  return redes.reduce<SocialLinkItem[]>((lista, rede) => {
    const href = extrairUrlLink(acf[rede.key]);
    if (!href) return lista;

    const source = acf[`${rede.key}_source`];
    const name = source?.label?.trim() || rede.fallbackName;

    lista.push({ name, href });
    return lista;
  }, []);
}