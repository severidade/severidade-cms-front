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
