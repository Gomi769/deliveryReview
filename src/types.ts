export type RestaurantCategory = '한식' | '중식' | '일식' | '분식' | '치킨' | '피자';

export type Restaurant = {
  id: string;
  name: string;
  category: RestaurantCategory;
  address: string;
  minOrderPrice: number;
  deliveryTime: string;
  deliveryFee: number;
  description: string;
  signatureMenu: string;
};

export type Review = {
  id: string;
  restaurantId: string;
  userName: string;
  rating: number;
  tasteScore: number;
  deliveryScore: number;
  packagingScore: number;
  content: string;
  createdAt: string;
};

export type NewReviewInput = Omit<Review, 'id' | 'createdAt'>;

export type ReviewStats = {
  reviewCount: number;
  averageRating: number;
  averageTaste: number;
  averageDelivery: number;
  averagePackaging: number;
};
