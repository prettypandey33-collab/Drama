export interface Drama {
  id: string;
  title: string;
  slug: string; // e.g. 'lovely-runner-review'
  alternativeTitle?: string;
  synopsis: string;
  episodes: number;
  year: number;
  country: 'K-Drama' | 'C-Drama' | 'J-Drama' | 'Thai Lakorn';
  genres: string[];
  tags: string[];
  bannerUrl: string;
  posterUrl: string;
  rating: number; // e.g. 4.8 out of 5
  director?: string;
  cast: string[];
  whereToWatch: Array<{ platform: string; url: string }>;
  publishedAt: string; // e.g. 2026-05-12
  isFeatured?: boolean;
  isObsessed?: boolean; // currently obsessed hero item
  scores: {
    plot: number; // 0-10 or 0-5. Let's use 10 for detailed bars, then format
    acting: number;
    ost: number;
    rewatchValue: number;
  };
  reviewContent: string; // Markdown or rich HTML-friendly text
  excerpt: string;
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
}

export interface Comment {
  id: string;
  dramaSlug: string;
  author: string;
  content: string;
  rating?: number;
  createdAt: string;
}
