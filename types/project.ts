export type ProjectResource = {
  label: string;
  url: string;
  icon?: string;
};

export type ProjectMedia = {
  type: "image" | "video";
  url: string;
  alt?: string;
};

export type ProjectCategory = {
  id: string;

  /*
   * Sidebar group name:
   * "WebApp Development"
   */
  label: string;

  /*
   * Sidebar directory:
   * "webdev"
   */
  prefix?: string;

  /*
   * Card badge:
   * "WebApp Dev"
   */
  badgeLabel?: string;

  /*
   * Filter heading:
   * "WebDev"
   */
  filterLabel?: string;

  color?: string;
};

export type Technology = {
  id: string;
  label: string;
  color?: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;

  year: number;
  dateLabel?: string;
  order: number;

  categoryIds: string[];
  technologyIds: string[];

  resources?: ProjectResource[];
  media?: ProjectMedia[];
};

export type ProjectFilter =
  | {
      type: "all";
    }
  | {
      type: "category";
      id: string;
    }
  | {
      type: "year";
      year: number;
    };