export type DealId = string;

export type Deal = {
  id: DealId;
  title: string;
  description: string;
  category: string;
  price: number; // in EUR for simplicity in this homework
  discountPercentage: number; // 0-100
  refurbedScore: number; // 0-100
  rating: number; // 0-5
};


