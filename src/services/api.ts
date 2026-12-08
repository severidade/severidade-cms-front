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

export async function getProjetos(): Promise<ProjetoWP[]> {
  if (!API_URL) {
    throw new Error("Variável VITE_WP_API_URL não encontrada no .env.local");
  }

  const response = await fetch(`${API_URL}/projetos?per_page=100`);

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
  }

  return response.json() as Promise<ProjetoWP[]>;
}

export async function getPaginaBySlug(slug: string): Promise<PaginaWP | null> {
  if (!API_URL) {
    throw new Error("Variável VITE_WP_API_URL não encontrada no .env.local");
  }

  const response = await fetch(`${API_URL}/pages?slug=${slug}`);

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
  }

  const paginas = (await response.json()) as PaginaWP[];
  return paginas[0] ?? null;
}
