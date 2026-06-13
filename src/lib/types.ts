export interface Painting {
  id: string;
  title: string;
  artist: string;
  price: number;
  originalPrice?: number;
  description: string;
  dimensions: string;
  medium: string;
  year: number;
  category: string;
  gradient: string;
  featured: boolean;
  inStock?: boolean;
  colors?: string[];
  priceHistory?: { date: string; price: number }[];
  reviews?: { name: string; rating: number; date: string; text: string }[];
}

export interface CartItem {
  painting: Painting;
  quantity: number;
  size?: string;
  frame?: string;
  sizeLabel?: string;
  frameLabel?: string;
  framePrice?: number;
  unitPrice: number;
  cartKey: string;
}

export interface Testimonial {
  name: string;
  text: string;
  rating: number;
}
