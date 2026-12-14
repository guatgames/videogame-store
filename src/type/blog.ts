export interface BlogCardProps {
  title?: string;
  description?: string;
  cover?: string;
  tags?: string[];
  date?: Date | string;
  author?: string;
  href?: string;
  readingTime?: string;
  slug?: string;
}

export interface MainBlogCardProps {
  title?: string;
  description?: string;
  cover?: string;
  tags?: string[];
  author?: string;
  href?: string;
  readingTime?: string;
  featuredLabel?: string;
}

export interface BlogFrontmatter {
  title?: string;
  description?: string;
  cover?: string;
  tags?: string[];
  author?: string;
  date?: string | Date;
  readingTime?: string;
  featured?: boolean;
  subtitle?: string;
  publisher?: string;
  heroLabel?: string;
}

export interface BlogModule {
  frontmatter: BlogFrontmatter;
  Content: any;
  file: string;
}

export interface BlogPageProps {
  blog: BlogModule;
  slug: string;
}
