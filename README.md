# Severidade CMS / Front — Portfólio Headless (WordPress + React)

Aplicação web desenvolvida em **React**, **TypeScript** e **Vite** como um exercício prático de arquitetura **Headless CMS**, consumindo conteúdo gerenciado no **WordPress** via REST API para construir um portfólio rápido, tipado e desacoplado.

---

## 💡 Uma Única Fonte de Dados, Dois Front-ends Distintos

O principal objetivo deste projeto é demonstrar na prática a separação total entre **gestão de conteúdo (Back-end)** e **camada de apresentação (Front-end)**.

A mesma base de dados em `cms.severidade.com.br` (páginas, projetos, mídias e campos personalizados) alimenta simultaneamente duas aplicações React independentes, com propostas visuais e experiências completamente diferentes:

| Camada / Aplicação | Link | Papel na Arquitetura |
| :--- | :--- | :--- |
| **Portfólio v1 (Este repositório)** | [portfoliocms.severidade.com.br](https://portfoliocms.severidade.com.br/) | Primeira implementação explorando o consumo da REST API do WordPress, roteamento SPA e geração dinâmica de meta tags Open Graph. |
| **Portfólio v2** | [portifoliov2.severidade.com.br](https://portifoliov2.severidade.com.br/) | Segunda abordagem visual e de interface construída sobre exatamente os mesmos endpoints e dados do CMS. |
| **Headless CMS (Back-end)** | `https://cms.severidade.com.br/wp-json/wp/v2` | Painel administrativo WordPress com Custom Post Types e Secure Custom Fields (SCF/ACF) expostos via REST API. |

---

## 🛠️ Stack Tecnológica e Decisões de Arquitetura

* **Front-end:** React + TypeScript + Vite
* **Roteamento SPA:** React Router DOM (`BrowserRouter` com rotas `/`, `/projetos` e `/projetos/:slug`)
* **Cache e Estado Assíncrono:** TanStack Query (`@tanstack/react-query`)
* **Modelagem de Conteúdo:** WordPress REST API + Secure Custom Fields (SCF/ACF)
* **SEO Social & Crawlers:** Integração híbrida com `public/.htaccess` + `public/og.php` para entregar meta tags (`og:title`, `og:description`, `og:image`) e miniaturas otimizadas (`150x150 px`) para robôs de compartilhamento (WhatsApp, LinkedIn, Slack) que não executam JavaScript
* **CI/CD:** GitHub Actions com build automatizado do Vite e deploy via FTP para hospedagem cPanel (HostGator)

---

## 📂 Estrutura do Projeto

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # Pipeline CI/CD de build e deploy via FTP
├── public/
│   ├── .htaccess               # Regras de fallback SPA e redirecionamento de crawlers
│   └── og.php                  # Gerador dinâmico de meta tags Open Graph via API
├── src/
│   ├── Components/             # Componentes globais de interface (NavBar, Footer)
│   ├── CSS/                    # Estilos globais e reset
│   ├── pages/                  # Páginas da aplicação (Home, Projects, Project, NotFound)
│   ├── services/               # Camada de comunicação HTTP com a REST API (api.ts)
│   ├── types/                  # Contratos TypeScript dos modelos da API (wordpressApi.ts)
│   └── utils/                  # Tratamento de campos customizados (customFields.ts) e SEO (seo.ts)
├── index.html
├── package.json
└── vite.config.ts