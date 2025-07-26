export interface Review {
  id: number;
  author: string;
  comment: string;
  stars: number;
}

export interface Restaurant {
  id: string;
  businessname: string;
  restauranttype: string;
  image: string;
  reviewsList: Review[];
  address: string;
  // Optional fields from db.json
  description?: string;
  phone?: string;
  email?: string;
  parkinglot?: boolean;
  slug?: string;
}
