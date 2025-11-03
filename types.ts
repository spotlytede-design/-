
export type Language = 'ar' | 'en';

export interface HeaderContent {
  logo: string;
  navLinks: { text: string; href: string }[];
  cta: string;
  languageToggle: {
    ar: string;
    en: string;
  };
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface ValueProp {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export interface ValuePropsContent {
  title: string;
  props: ValueProp[];
}

export interface Service {
  image: string;
  title: string;
  description: string;
  linkText: string;
}

export interface ServicesContent {
  title: string;
  services: Service[];
}

export interface Course {
  image: string;
  title: string;
  pitch: string;
  cta: string;
}

export interface FeaturedCoursesContent {
  title: string;
  courses: Course[];
}

export interface PortfolioItem {
  image: string;
  category: string;
  title: string;
}
export interface PortfolioContent {
  title: string;
  items: PortfolioItem[];
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  logo: string;
}

export interface TestimonialsContent {
  title: string;
  testimonials: Testimonial[];
}

export interface PricingTeaserContent {
  title: string;
  description: string;
  cta: string;
}

export interface FooterContent {
  microcopy: string;
  contact: {
    title: string;
    address: string;
    phone: string;
    email: string;
  };
  sitemap: {
    title: string;
    links: { text: string; href: string }[];
  };
  newsletter: {
    title: string;
    placeholder: string;
    cta: string;
  };
  socials: {
    title: string;
  };
  copy: string;
}

export interface WhatsAppContent {
  tooltip: string;
}

export interface Content {
  header: HeaderContent;
  hero: HeroContent;
  valueProps: ValuePropsContent;
  services: ServicesContent;
  featuredCourses: FeaturedCoursesContent;
  portfolio: PortfolioContent;
  testimonials: TestimonialsContent;
  pricingTeaser: PricingTeaserContent;
  footer: FooterContent;
  whatsapp: WhatsAppContent;
}
