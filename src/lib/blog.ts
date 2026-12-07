export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | {
      type: "cta";
      text: string;
      href?: string;
      anchor?: string;
      buttonLabel?: string;
      buttonHref?: string;
    };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  author: string;
  category: string;
  readTimeMinutes: number;
  keywords: string[];
  image: { src: string; alt: string };
  content: BlogBlock[];
  relatedSlugs?: string[];
};

export const posts: BlogPost[] = [];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  posts.find((post) => post.slug === slug);
