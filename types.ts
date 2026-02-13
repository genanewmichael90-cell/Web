
export interface SiteSection {
  type: 'hero' | 'features' | 'about' | 'testimonials' | 'pricing' | 'footer';
  title: string;
  subtitle?: string;
  content?: string;
  items?: any[];
  cta?: {
    text: string;
    link: string;
  };
  imagePrompt?: string;
  imageUrl?: string;
}

export interface WebsiteConfig {
  name: string;
  tagline: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    darkMode: boolean;
  };
  sections: SiteSection[];
}

export type GenerationStatus = 'idle' | 'generating_structure' | 'generating_images' | 'completed' | 'error';
