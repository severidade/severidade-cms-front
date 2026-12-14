import type {
  ProjetoCompleto,
  PaginaWP,
  SocialLinksWP,
} from "../types/wordpressApi";

const API_URL = import.meta.env.VITE_WP_API_URL;

export async function getProjetos(): Promise<ProjetoCompleto[]> {
  if (!API_URL) {
    throw new Error("Variável VITE_WP_API_URL não encontrada no .env.local");
  }

  const response = await fetch(`${API_URL}/projetos?per_page=100`);

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
  }

  return response.json() as Promise<ProjetoCompleto[]>;
}

export async function getPaginaBySlug(slug: string): Promise<PaginaWP | null> {
  if (!API_URL) {
    throw new Error("Variável VITE_WP_API_URL não encontrada no .env.local");
  }

  const response = await fetch(
    `${API_URL}/pages?slug=${encodeURIComponent(slug)}`
  );

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
  }

  const paginas = (await response.json()) as PaginaWP[];
  return paginas[0] ?? null;
}

export async function getProjetoBySlug(
  slug: string
): Promise<ProjetoCompleto | null> {
  if (!API_URL) {
    throw new Error("Variável VITE_WP_API_URL não encontrada no .env.local");
  }

  const response = await fetch(
    `${API_URL}/projetos?slug=${encodeURIComponent(slug)}`
  );

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
  }

  const projetos = (await response.json()) as ProjetoCompleto[];
  return projetos[0] ?? null;
}

export async function getSocialLinks(): Promise<SocialLinksWP | null> {
  if (!API_URL) {
    throw new Error("Variável VITE_WP_API_URL não encontrada no .env.local");
  }

  const response = await fetch(
    `${API_URL}/pages?slug=social-links&_fields=acf`
  );

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
  }

  const paginas = (await response.json()) as SocialLinksWP[];
  return paginas[0] ?? null;
}
