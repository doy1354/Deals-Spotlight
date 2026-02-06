import type { Deal, DealId } from '../model/deal';

const DEALS: Deal[] = [
  {
    id: 'iphone-13-mini',
    title: 'iPhone 13 mini 128GB',
    description: 'Compact flagship with great camera and battery for its size.',
    category: 'Phones',
    price: 429,
    discountPercentage: 22,
    refurbedScore: 91,
    rating: 4.7,
  },
  {
    id: 'macbook-air-m1',
    title: 'MacBook Air (M1) 256GB',
    description: 'Silent, fast, and excellent battery life for everyday work.',
    category: 'Laptops',
    price: 699,
    discountPercentage: 30,
    refurbedScore: 95,
    rating: 4.8,
  },
  {
    id: 'galaxy-s22',
    title: 'Samsung Galaxy S22 128GB',
    description: 'Bright display and strong performance in a compact Android.',
    category: 'Phones',
    price: 389,
    discountPercentage: 28,
    refurbedScore: 88,
    rating: 4.6,
  },
  {
    id: 'ipad-9th-gen',
    title: 'iPad 9th gen 64GB',
    description: 'The classic iPad: great for reading, streaming and note taking.',
    category: 'Tablets',
    price: 239,
    discountPercentage: 18,
    refurbedScore: 84,
    rating: 4.5,
  },
  {
    id: 'pixel-7',
    title: 'Google Pixel 7 128GB',
    description: 'Clean Android with excellent camera and smart features.',
    category: 'Phones',
    price: 359,
    discountPercentage: 25,
    refurbedScore: 90,
    rating: 4.6,
  },
  {
    id: 'lenovo-x1-carbon',
    title: 'Lenovo X1 Carbon (Gen 9) 512GB',
    description: 'Lightweight business laptop with premium keyboard and build.',
    category: 'Laptops',
    price: 899,
    discountPercentage: 35,
    refurbedScore: 89,
    rating: 4.4,
  },
  {
    id: 'sony-wh1000xm4',
    title: 'Sony WH-1000XM4',
    description: 'Top-tier noise cancellation with rich sound.',
    category: 'Audio',
    price: 189,
    discountPercentage: 40,
    refurbedScore: 86,
    rating: 4.7,
  },
  {
    id: 'switch-oled',
    title: 'Nintendo Switch OLED',
    description: 'Vibrant handheld display and versatile docking.',
    category: 'Gaming',
    price: 269,
    discountPercentage: 15,
    refurbedScore: 83,
    rating: 4.6,
  },
  {
    id: 'surface-pro-8',
    title: 'Surface Pro 8 256GB',
    description: 'A tablet that can replace a laptop when you need flexibility.',
    category: 'Tablets',
    price: 749,
    discountPercentage: 27,
    refurbedScore: 87,
    rating: 4.3,
  },
  {
    id: 'airpods-pro-2',
    title: 'AirPods Pro (2nd gen)',
    description: 'Great transparency mode and improved noise cancellation.',
    category: 'Audio',
    price: 169,
    discountPercentage: 20,
    refurbedScore: 92,
    rating: 4.8,
  },
  {
    id: 'oneplus-10-pro',
    title: 'OnePlus 10 Pro 256GB',
    description: 'Fast charging and smooth performance with a premium feel.',
    category: 'Phones',
    price: 329,
    discountPercentage: 33,
    refurbedScore: 80,
    rating: 4.2,
  },
  {
    id: 'ipad-mini-6',
    title: 'iPad mini 6 64GB',
    description: 'Tiny powerhouse for reading, sketching, and travel.',
    category: 'Tablets',
    price: 399,
    discountPercentage: 12,
    refurbedScore: 85,
    rating: 4.5,
  },
];

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export async function listDeals() {
  await delay(250);
  return DEALS;
}

export async function getDealById(id: DealId) {
  await delay(120);
  return DEALS.find((d) => d.id === id);
}


