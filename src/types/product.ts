export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  unit: string;
  categoryId: string;
  categoryName: string;
  images: string[];
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  stock: number;
}
