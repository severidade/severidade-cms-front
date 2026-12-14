export interface CampoSCFSource<T = unknown> {
  label: string;
  type: string;
  formatted_value: T;
}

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
    destacar_na_home?: boolean;
    destacar_na_home_source?: CampoSCFSource<boolean>;
    imagem_avatar?: ImagemACF;
    imagem_avatar_source?: CampoSCFSource<string | false>;
    imagem_principal?: ImagemACF;
    imagem_principal_source?: CampoSCFSource<string | false>;
    lead?: string;
    lead_source?: CampoSCFSource<string>;
    link_do_github?: string;
    link_do_github_source?: CampoSCFSource<string>;
    link_do_site?: string;
    link_do_site_source?: CampoSCFSource<string>;
    video_principal?: string;
    video_principal_source?: CampoSCFSource<string>;
    [key: string]: unknown;
  };
}

export type ProjetoCompleto = ProjetoWP & {
  content?: {
    rendered: string;
  };
  acf?: ProjetoWP["acf"] & {
    imagem?: ImagemACF;
    capa?: ImagemACF;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
  };
};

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


export interface SocialLinksWP {
  acf?: {
    social_linkedin?: string;
    social_linkedin_source?: CampoSCFSource<string>;
    social_github?: string;
    social_github_source?: CampoSCFSource<string>;
    social_codepen?: string;
    social_codepen_source?: CampoSCFSource<string>;
    social_behance?: string;
    social_behance_source?: CampoSCFSource<string>;
    [key: string]: unknown;
  };
}

export interface SocialLinkItem {
  name: string;
  href: string;
}