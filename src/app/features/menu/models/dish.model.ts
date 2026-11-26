export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  categorySlug: string;
  categoryName: string;
  imageFileName: string | null;
  imageUrl: string | null;
  slowImageUrl: string | null;
  isAvailable: boolean;
}