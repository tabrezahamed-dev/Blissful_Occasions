export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image?: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface InfoBox {
  id: number;
  title: string;
  description: string;
  icon: JSX.Element;
}

export interface GalleryImage {
  id: number;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface CounterItem {
  id: number;
  value: string;
  label: string;
}