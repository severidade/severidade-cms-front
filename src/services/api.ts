import type { ProjetoCompleto } from "../utils/seo";

const API_URL = import.meta.env.VITE_WP_API_URL;

export interface ProjetoWP {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  excerpt?: {
    rendered: string;
  };
  acf?: {
    lead?: string;
    imagem_principal?: string | false;
    imagem_avatar?: string | false;
    video_principal?: string;
    [key: string]: unknown;
  };
}

export interface PaginaWP {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content?: {
    rendered: string;
  };
  acf?: {
    [key: string]: unknown;
  };
}

const cachePaginas = new Map<string, Promise<PaginaWP | null>>();
const cacheProjetoPorSlug = new Map<string, Promise<ProjetoCompleto | null>>();
let cacheProjetos: Promise<ProjetoCompleto[]> | null = null;

export function getProjetos(): Promise<ProjetoCompleto[]> {
  if (!API_URL) {
    return Promise.reject(
      new Error("Variável VITE_WP_API_URL não encontrada no .env.local")
    );
  }

  if (cacheProjetos) return cacheProjetos;

  cacheProjetos = fetch(`${API_URL}/projetos?per_page=100`)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Erro na API (${response.status}): ${response.statusText}`
        );
      }
      const dados = (await response.json()) as ProjetoCompleto[];

      for (const projeto of dados) {
        if (projeto.slug) {
          cacheProjetoPorSlug.set(projeto.slug, Promise.resolve(projeto));
        }
      }

      return dados;
    })
    .catch((erro) => {
      cacheProjetos = null;
      throw erro;
    });

  return cacheProjetos;
}

export function getPaginaBySlug(slug: string): Promise<PaginaWP | null> {
  if (!API_URL) {
    return Promise.reject(
      new Error("Variável VITE_WP_API_URL não encontrada no .env.local")
    );
  }

  const emCache = cachePaginas.get(slug);
  if (emCache) return emCache;

  const requisicao = fetch(`${API_URL}/pages?slug=${encodeURIComponent(slug)}`)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Erro na API (${response.status}): ${response.statusText}`
        );
      }
      const paginas = (await response.json()) as PaginaWP[];
      return paginas[0] ?? null;
    })
    .catch((erro) => {
      cachePaginas.delete(slug);
      throw erro;
    });

  cachePaginas.set(slug, requisicao);
  return requisicao;
}

export function getProjetoBySlug(
  slug: string
): Promise<ProjetoCompleto | null> {
  if (!API_URL) {
    return Promise.reject(
      new Error("Variável VITE_WP_API_URL não encontrada no .env.local")
    );
  }

  const emCache = cacheProjetoPorSlug.get(slug);
  if (emCache) return emCache;

  const requisicao = fetch(
    `${API_URL}/projetos?slug=${encodeURIComponent(slug)}`
  )
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(
          `Erro na API (${response.status}): ${response.statusText}`
        );
      }
      const projetos = (await response.json()) as ProjetoCompleto[];
      return projetos[0] ?? null;
    })
    .catch((erro) => {
      cacheProjetoPorSlug.delete(slug);
      throw erro;
    });

  cacheProjetoPorSlug.set(slug, requisicao);
  return requisicao;
}
