export interface Project {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  shortDescription: string;
  description: string;
  designGoals: string[];
  designHighlights: {
    title: string;
    description: string;
  }[];
  image: string;
  imageAlt: string;
  coverImage?: string;
  coverImageAlt?: string;
  fullImage?: string;
  accentColor: string;
  year: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
}
