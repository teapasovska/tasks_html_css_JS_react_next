export interface Review {
  id: number;
  author: string;
  comment: string;
  stars: number;
}

export interface Restaurant {
  id: number;
  name: string;
  type: string;
  image: string;
  reviews: Review[];
  description: string;
  location: string;
}
