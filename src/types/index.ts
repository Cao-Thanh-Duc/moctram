export interface Product {
  id: string;
  name: {
    vi: string;
    en: string;
  };
  description: {
    vi: string;
    en: string;
  };
  price: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

export interface BlogPost {
  id: string;
  title: {
    vi: string;
    en: string;
  };
  excerpt: {
    vi: string;
    en: string;
  };
  content: {
    vi: string;
    en: string;
  };
  image: string;
  date: string;
  author: string;
}

export interface FAQ {
  id: string;
  question: {
    vi: string;
    en: string;
  };
  answer: {
    vi: string;
    en: string;
  };
}

export type Language = 'vi' | 'en';